import { googleRequest, GoogleServiceError } from "../events/sheets";
import { validateEvents, type CalendarEvent } from "@/lib/calendar/events";

export const publishedEventHeaders = ["ID", "Title", "Description", "Category", "Start", "End", "Location", "Organizer", "Branch", "Semester", "Status", "Registration URL", "Published", "Event Scope"];
export const legacyPublishedEventHeaders = publishedEventHeaders.slice(0, 13);
type Cell = string | number | boolean;
type SheetValues = { values?: Cell[][] };
type SheetRequest = typeof googleRequest;
const queues = new Map<string, Promise<unknown>>();

function endpoint(sheet: string) {
  if (!/^[a-zA-Z0-9_-]+$/.test(sheet)) throw new Error("Invalid calendar spreadsheet ID.");
  return `https://sheets.googleapis.com/v4/spreadsheets/${sheet}`;
}

/** Only these fields can enter the public API; never serialize a request record. */
export function eventsFromRows(rows: Cell[][]): readonly CalendarEvent[] {
  if (JSON.stringify(rows[0]) !== JSON.stringify(publishedEventHeaders) &&
    JSON.stringify(rows[0]) !== JSON.stringify(legacyPublishedEventHeaders)) {
    throw new Error("PublishedEvents headers do not match the calendar schema.");
  }
  const ids = new Set<string>();
  const events: CalendarEvent[] = [];
  for (const row of rows.slice(1)) {
    if (!row.some(value => String(value).trim())) continue;
    const text = (index: number) => String(row[index] ?? "").trim();
    const id = text(0);
    if (id && ids.has(id)) throw new Error("Duplicate public event ID.");
    if (id) ids.add(id);
    const published = text(12).toLowerCase();
    if (!["", "false", "true"].includes(published)) throw new Error("Published must be TRUE or FALSE.");
    if (published !== "true") continue; // Team drafts remain private until explicitly published.
    if (rows[0]?.length === 13 && text(13)) throw new Error("Event Scope data requires the migrated header.");
    const registrationUrl = text(11);
    const eventScope = text(13);
    events.push({
      id, title: text(1), description: text(2), category: text(3) as CalendarEvent["category"],
      start: text(4), end: text(5), location: text(6), organizer: text(7),
      branch: text(8) as CalendarEvent["branch"],
      semester: (text(9) === "all" ? "all" : Number(text(9))) as CalendarEvent["semester"],
      status: text(10) as CalendarEvent["status"],
      ...(registrationUrl ? { registrationUrl } : {}),
      ...(eventScope ? { eventScope: eventScope as CalendarEvent["eventScope"] } : {}),
    });
  }
  return validateEvents(events);
}

export function eventToRow(event: CalendarEvent): Cell[] {
  validateEvents([event]);
  return [event.id, event.title, event.description, event.category, event.start, event.end,
    event.location, event.organizer, event.branch, event.semester, event.status, event.registrationUrl ?? "", true, event.eventScope ?? ""];
}

async function readTabRows(sheet: string, tab: string, request: SheetRequest): Promise<Cell[][]> {
  const result = await request<SheetValues>(`${endpoint(sheet)}/values/${tab}?valueRenderOption=UNFORMATTED_VALUE`, "GET");
  return result.values ?? [];
}

export async function readPublishedEvents(sheet: string, request: SheetRequest = googleRequest) {
  const primaryRows = await readTabRows(sheet, "PublishedEvents", request);
  const primaryEvents = eventsFromRows(primaryRows);
  let bufferRows: Cell[][] = [];
  try {
    bufferRows = await readTabRows(sheet, "PublishedEvents_2", request);
  } catch {
    return primaryEvents;
  }
  if (bufferRows.length) {
    const bufferEvents = eventsFromRows(bufferRows);
    const seen = new Set(primaryEvents.map(e => e.id));
    for (const event of bufferEvents) {
      if (seen.has(event.id)) throw new Error("Duplicate public event ID across tabs.");
      seen.add(event.id);
    }
    return [...primaryEvents, ...bufferEvents];
  }
  return primaryEvents;
}

/** Serialized within this writer process; retries never overwrite team edits or hidden events. */
export async function addPublishedEvent(sheet: string, event: CalendarEvent, request: SheetRequest = googleRequest): Promise<string> {
  const values = eventToRow(event);
  const previous = queues.get(sheet) ?? Promise.resolve();
  const operation = previous.catch(() => undefined).then(async () => {
    const rows = await readTabRows(sheet, "PublishedEvents", request);
    eventsFromRows(rows); // Refuse to write to an invalid register.
    if (rows.slice(1).some(row => String(row[0] ?? "").trim() === event.id)) return event.id;
    let bufferRows: Cell[][] = [];
    try {
      bufferRows = await readTabRows(sheet, "PublishedEvents_2", request);
      eventsFromRows(bufferRows);
    } catch (error) {
      // Older registers may not have an overflow tab. Other failures must not hide IDs.
      if (!(error instanceof GoogleServiceError) || error.status !== 400) throw error;
    }
    if (bufferRows.slice(1).some(row => String(row[0] ?? "").trim() === event.id)) return event.id;
    // Preserve drafts, including scope-only rows and unchecked Published cells.
    const nextRow = (tabRows: Cell[][]) => {
      const empty = tabRows.findIndex((row, index) => index > 0 &&
        !row.some((value, column) => column === 12
          ? String(value).toLowerCase() === "true"
          : Boolean(String(value).trim())));
      return empty === -1 ? tabRows.length + 1 : empty + 1;
    };
    const primaryRow = nextRow(rows);
    const tab = primaryRow <= 10000 ? "PublishedEvents" : "PublishedEvents_2";
    const targetRows = tab === "PublishedEvents" ? rows : bufferRows;
    if (!targetRows.length) throw new Error("Prepare the overflow tab before publishing more events.");
    const row = tab === "PublishedEvents" ? primaryRow : nextRow(bufferRows);
    if (row > 10000) throw new Error("Public calendar needs archival before adding more events.");
    const migrated = targetRows[0]?.length === publishedEventHeaders.length;
    if (event.eventScope !== undefined && !migrated) {
      throw new Error("Migrate PublishedEvents headers before publishing classified events.");
    }
    const endColumn = migrated ? "N" : "M";
    await request(`${endpoint(sheet)}/values/${tab}!A${row}:${endColumn}${row}?valueInputOption=RAW`, "PUT", {
      values: [migrated ? values : values.slice(0, 13)],
    });
    return event.id;
  });
  queues.set(sheet, operation);
  try { return await operation; }
  finally { if (queues.get(sheet) === operation) queues.delete(sheet); }
}
