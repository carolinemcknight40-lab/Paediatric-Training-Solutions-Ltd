import { createHmac } from "node:crypto";
import { setTimeout as wait } from "node:timers/promises";
import { Resend } from "resend";
import validator from "validator";

const destination = "info@paediatrictrainingsolutions.co.uk";
const limits = { firstName: 80, lastName: 80, email: 254, telephone: 32, callback: 3, message: 3000 };
type Fields = Record<keyof typeof limits, string>;

function result(status: number) {
  return Response.json({ accepted: status === 202 }, {
    status, headers: { "Cache-Control": "private, no-store" },
  });
}

async function readBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let json = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.byteLength;
    if (bytes > 16384) {
      await reader.cancel();
      return null;
    }
    json += decoder.decode(value, { stream: true });
  }
  return JSON.parse(json + decoder.decode()) as unknown;
}

function validate(raw: unknown): Fields | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const data = raw as Record<string, unknown>;
  if (data.website !== "" || Object.keys(data).some(k => k !== "website" && !Object.hasOwn(limits, k))) return null;
  const fields = {} as Fields;
  for (const name of Object.keys(limits) as (keyof Fields)[]) {
    const input = data[name] ?? (name === "telephone" ? "" : undefined);
    if (typeof input !== "string") return null;
    const value = input.normalize("NFC").replace(/\r\n?/g, "\n");
    if (value.length > limits[name] || /[\p{Cc}\p{Zl}\p{Zp}\u202a-\u202e\u2066-\u2069]/u.test(
      name === "message" ? value.replace(/[\n\t]/g, "") : value
    )) return null;
    fields[name] = value.trim();
    if (!fields[name] && name !== "telephone") return null;
  }
  if (!["Yes", "No"].includes(fields.callback)) return null;
  if (![fields.firstName, fields.lastName].every(n => /\p{L}/u.test(n) && !/[<>@]/.test(n))) return null;
  if (!validator.isEmail(fields.email, { allow_utf8_local_part: false }) || /[<>,;"\\]/.test(fields.email)) return null;
  if (fields.telephone && (!/^\+?[\d ().-]+$/.test(fields.telephone) ||
    !/^\d{6,15}$/.test(fields.telephone.replace(/\D/g, "")))) return null;
  return fields;
}

function template(fields: Fields) {
  const details = [
    ["Name", fields.firstName + " " + fields.lastName],
    ["Email", fields.email],
    ["Telephone", fields.telephone || "Not provided"],
    ["Callback requested", fields.callback],
    ["Message", fields.message],
  ];
  const title = "Paediatric Training Solutions Ltd";
  const subject = (fields.message.startsWith("[TEST]") ? "[TEST] " : "") + "Website enquiry";
  const text = [title, subject, ...details.map(([k, v]) => k + ": " + v)].join("\n\n");
  const html = `<div style="max-width:600px;margin:auto;font:16px/1.5 Arial,sans-serif;color:#302638;background:#f8f5fc">
    <div style="padding:24px;background:#513372;color:white">${title}
      <h1 style="margin:6px 0 0;font:28px Georgia,serif">${subject}</h1>
    </div>
    <div style="padding:24px;overflow-wrap:anywhere">${details.map(([label, value]) =>
      `<p style="margin:0 0 16px"><strong style="color:#513372">${label}</strong><br>${validator.escape(value).replace(/\n/g, "<br>")}</p>`
    ).join("")}</div></div>`;
  return { subject, text, html };
}

// Only operational tests request delivery telemetry. Never log messages, IDs or provider errors.
async function checkDelivery(client: Resend, id: string) {
  try {
    for (const delay of [2500, 5000, 9000]) {
      await wait(delay);
      const { data, error } = await client.emails.get(id);
      if (error) {
        console.info("Enquiry test status unavailable", error.statusCode);
        return;
      }
      const status = data?.last_event;
      if (status && ["delivered", "bounced", "failed", "suppressed", "delivery_delayed", "opened", "clicked"].includes(status)) {
        console.info("Enquiry test status", status);
        return;
      }
    }
    console.info("Enquiry test status pending");
  } catch {
    console.info("Enquiry test status unavailable");
  }
}

// The project's persistent Vercel firewall rule limits /api/enquiry before function invocation.
export async function handleEnquiry(request: Request, schedule: (fn: () => Promise<void>) => void) {
  if (request.headers.get("origin") !== new URL(request.url).origin) return result(403);
  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") return result(415);
  const fields = validate(await readBody(request).catch(() => null));
  if (!fields) return result(400);

  const key = process.env.RESEND_API_KEY?.trim();
  const from = process.env.ENQUIRY_FROM_EMAIL?.trim();
  const to = process.env.ENQUIRY_TO_EMAIL?.trim().toLowerCase();
  if (!key || !from || !validator.isEmail(from, { allow_display_name: true }) ||
      !/@paediatrictrainingsolutions\.co\.uk>?$/i.test(from) || to !== destination) return result(503);

  // Identical retries on different server instances get the same Resend key for 24 hours.
  const idempotencyKey = createHmac("sha256", key).update(JSON.stringify(fields)).digest("hex");
  try {
    const client = new Resend(key);
    const { data, error } = await client.emails.send(
      { from, to, replyTo: fields.email, ...template(fields) }, { idempotencyKey },
    );
    if (error || !data?.id) return result(error?.statusCode === 429 ? 429 : 502);
    if (fields.message.startsWith("[TEST]")) schedule(() => checkDelivery(client, data.id));
    return result(202);
  } catch {
    return result(502);
  }
}
