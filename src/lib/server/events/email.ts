import nodemailer from "nodemailer";
import { smtpConfig, isMailbox } from "./config";
import type { EventRequest, Purpose, RequestRecord } from "@/lib/events/types";

export function buildReviewEmail(input: {
  from: string;
  to: string;
  requestId: string;
  reviewUrl: string;
  event: EventRequest;
  purpose?: "verify" | "review";
  organization?: string;
}) {
  if (!isMailbox(input.from) || !isMailbox(input.to)) throw new Error("Invalid configured mailbox");
  if (!/^[a-zA-Z0-9-]{1,80}$/.test(input.requestId)) throw new Error("Invalid request ID");
  const url = new URL(input.reviewUrl);
  if ((url.protocol !== "https:" && !(url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname))) || url.username || url.password) throw new Error("Review link must use HTTPS");
  const organization = input.organization?.trim() || "SoIT";
  if (organization.length > 100 || /[\r\n\u0000-\u001f]/.test(organization)) throw new Error("Invalid organization name");
  const isOpportunity = input.event.listingType === "opportunity";
  const entityName = isOpportunity ? "opportunity" : "event";
  // Keep a plain-text fallback and escape every value in the HTML alternative.
  const documentLabel = isOpportunity
    ? "Supporting Document / Official Offer or Circular"
    : "Supporting Document / Official Circular";
  const body = [
    input.purpose === "verify"
      ? `Verify your ${organization} ${isOpportunity ? "opportunity submission" : "event request"}`
      : `${organization} ${isOpportunity ? "opportunity submission" : "event request"} — pending review`,
    `Request ID: ${input.requestId}`,
    `Submitted by: ${input.event.name} (${input.event.email})`,
    `${isOpportunity ? "Opportunity title" : "Title"}: ${input.event.title}`,
    `${isOpportunity ? "Organization / Company" : "Organizing organization / club"}: ${input.event.organizer}`,
    ...(input.event.coordinatorName ? [`${isOpportunity ? "Contact / Coordinator" : "Event coordinator / person in charge"}: ${input.event.coordinatorName}`] : []),
    ...(input.event.coordinatorPhone ? [`${isOpportunity ? "Contact phone" : "Coordinator contact number"}: ${input.event.coordinatorPhone}`] : []),
    `${isOpportunity ? "Application Opens" : "Start"}: ${input.event.start}`,
    `${isOpportunity ? "Application Deadline" : "End"}: ${input.event.end}`,
    `${isOpportunity ? "Location / Work Mode" : "Location"}: ${input.event.location}`,
    ...(input.event.registrationUrl ? [`${isOpportunity ? "Application / Registration URL" : "Registration URL"}: ${input.event.registrationUrl}`] : []),
    ...(input.event.documentUrl ? [`${documentLabel}: ${input.event.documentUrl}`] : []),
    "", input.event.description, "",
    input.purpose === "verify" ? "Confirm your email to send this request for review. If you did not submit it, ignore this email:" : "Open the secure review page to approve or reject:", input.reviewUrl,
    "", `Approval queues these ${entityName} details for publication on the website.`,
  ].join("\r\n");
  const escape = (value: string) => value.replace(/[&<>"']/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!);
  const documentLine = input.event.documentUrl ? `${documentLabel}: ${input.event.documentUrl}` : null;
  const documentSectionHtml = input.event.documentUrl
    ? `<p style="margin:16px 0"><strong>${escape(documentLabel)}:</strong><br /><a href="${escape(input.event.documentUrl)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;background:#374151;color:white;padding:10px 18px;text-decoration:none;border-radius:6px;font-size:14px;margin-top:6px">View Supporting Document</a></p>`
    : "";
  const htmlBody = body
    .split("\r\n")
    .filter(line => line !== input.reviewUrl && line !== documentLine)
    .map(line => `<p>${escape(line)}</p>`)
    .join("");
  const buttonLabel = input.purpose === "verify"
    ? (isOpportunity ? "Verify Opportunity Request" : "Verify Event Request")
    : (isOpportunity ? "Review Opportunity" : "Review Event");
  const html = `<div style="font-family:Arial,sans-serif;line-height:1.6;color:#1f2937">${htmlBody}${documentSectionHtml}<p><a href="${escape(input.reviewUrl)}" style="display:inline-block;background:#190080;color:white;padding:12px 20px;text-decoration:none;border-radius:6px">${buttonLabel}</a></p></div>`;
  return {
    html,
    from: input.from,
    to: input.to,
    subject: `${organization} ${entityName} ${input.purpose === "verify" ? "verification" : "review"} ${input.requestId}`,
    text: body,
  };
}

export async function verifySmtpConnection() {
  try {
    await nodemailer.createTransport(smtpConfig()).verify();
  } catch {
    throw new Error("SMTP connection failed. Check host, TLS settings and credentials.");
  }
}

export async function sendWorkflowEmail(
  record: RequestRecord,
  purpose: Purpose,
  url: string,
  from: string,
  reviewer: string,
) {
  const message = buildReviewEmail({
    from,
    to: purpose === "verify" ? record.event.email : reviewer,
    requestId: record.id,
    reviewUrl: url,
    event: record.event,
    purpose,
    organization: process.env.EVENT_ORGANIZATION_NAME,
  });
  try {
    const result = await nodemailer.createTransport(smtpConfig()).sendMail(message);
    if (!result.messageId || !result.accepted.some(address =>
      address.toLowerCase() === message.to.toLowerCase())) {
      throw new Error("Recipient not accepted");
    }
    return result.messageId;
  } catch {
    // Delivery may have occurred before a timeout: the workflow records unknown,
    // rather than automatically resending and potentially duplicating mail.
    throw new Error("SMTP delivery could not be confirmed.");
  }
}
