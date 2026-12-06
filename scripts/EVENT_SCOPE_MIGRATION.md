# Event Scope migration (Phase 4)

This procedure is for later operator execution. No live migration or verification
was performed during implementation. Do not deploy Phase 3 by itself.

## Schema and compatibility

Both `PublishedEvents` and `PublishedEvents_2` retain columns A–M exactly:

`ID, Title, Description, Category, Start, End, Location, Organizer, Branch, Semester, Status, Registration URL, Published`

Column N is appended as `Event Scope`, with `campus` / `external` dropdown values.
Blank scope is allowed for historical rows; the API omits `eventScope` for those
rows. No existing event category, ID, scope, or other record value is backfilled.
Requests, Audit, and State schemas are unchanged by this phase.

The reader accepts exact 13- or 14-column headers. Classified new publications
require the target tab's 14-column header; otherwise they fail and remain queued.
Historical approvals without classification continue to publish as `institute`
without scope, including to a legacy tab. Malformed supplied classification is
rejected rather than falling back to historical behavior.

The readiness checker imports the shared new header definition and requires both
public tabs to be migrated even though runtime reads support mixed schemas.

## 1. Prepare and back up

1. Schedule a maintenance window. Pause submissions/approvals, automatic repair
   jobs, and manual sheet editing; allow in-flight delivery operations to finish.
   Preserve the existing single-writer deployment arrangement.
2. In Google Sheets, use **File → Make a copy** of the entire event workbook,
   including hidden State and both overflow tabs. Give it a timestamped name and
   keep the same restricted access as the original. Record the copy location.
3. Download an Excel backup using **File → Download → Microsoft Excel (.xlsx)**.
4. Record the current public event IDs/counts, row counts, exact headers, and queued
   publication IDs. Keep private State data out of public logs and screenshots.
5. Confirm both public tabs have the exact legacy or new headers. For legacy
   tabs, column N and later columns must contain no data/formulas. Unexpected
   contents require manual reconciliation; do not clear them to force migration.
6. Confirm the existing local `.env.local` targets the intended workbook and
   authorized service account without printing credentials or editing the file.

## 2. Local checks, then authorized migration

From `/Users/nikhil/website/`, verify `git branch --show-current` is `trainee`.
Do not switch branches or discard local changes.

Run offline first:

```sh
node --import ./scripts/typescript-loader.ts scripts/check-event-classification.ts
node --import ./scripts/typescript-loader.ts scripts/check-event-publication.ts
```

After backup and authorization, run the existing preparation command:

```sh
npm run events:prepare
```

This command writes to the configured workbook. It validates all existing headers
before writes, expands grids as needed, appends N1 to legacy public tabs, and adds
scope dropdown validation to both public tabs. It also retains the preparation
script's existing tab creation, legacy Requests upgrades, and formatting behavior.
It does not rewrite event data rows. It refuses occupied new columns, including
formulas that display blank values. Rerunning after successful or partially
completed migration is supported; inspect any failure before rerunning.

## 3. Verify before resuming

1. Confirm N1 is exactly `Event Scope` on both public tabs and column M remains
   `Published`. Compare A–M values, IDs, published flags, and private records to
   the backup. Historical N cells should remain blank.
2. Run:

```sh
npm run events:check
```

This reads the workbook and authenticates SMTP, but does not send emails or
publish events. It requires the new headers on both public tabs and validates
public records. It does not prove write permissions or successful email delivery.
3. With the Phase 4 application running, inspect `GET /api/calendar-events` after
   the existing 60-second cache interval. Verify existing events remain present,
   missing scopes are omitted, and no private request fields appear.
4. Resume the single writer only after code and schema are ready. For an approved
   queued request needing repair, use its existing UUID:

```sh
npm run events:repair -- <request-UUID>
```

Repair can publish and send existing workflow notifications; run only when those
effects are authorized. Do not use reissue options just to retry publication.
Verify the same `request-<UUID>` occurs once across both public tabs, with its
saved category and scope, then check the API after the cache interval.

Existing IDs are never overwritten, including hidden rows and team edits. If a
request was already published by older code with incorrect/default classification,
repair will not reclassify that existing row. Reconcile such rows separately with
an authorized reviewer; never infer campus scope.

On failure, keep writers paused and inspect the error. Do not restore an old
backup over subsequent submissions or approvals. Any restoration must account
for changes since the backup. No deployment, repair, or restoration is authorized
merely by this document.
