import assert from "node:assert/strict";
import { test } from "node:test";
import { handleEnquiry } from "../src/app/api/enquiry/service.ts";

const valid = {
  firstName: "Jo", lastName: "O'Neil", email: "jo@example.org",
  telephone: "+44 (0) 1234 567890", callback: "Yes", website: "",
  message: "Training & consultancy\n<img src=x>",
};
const origin = "https://example.org";
async function send(body = valid, headers = {}) {
  const tasks = [];
  const response = await handleEnquiry(new Request(origin + "/api/enquiry", {
    method: "POST", headers: { origin, "content-type": "application/json", ...headers },
    body: typeof body === "string" ? body : JSON.stringify(body),
  }), task => tasks.push(task));
  assert.equal(tasks.length, response.status === 202 ? 1 : 0);
  for (const task of tasks) await task();
  return response;
}

test("rejects invalid, cross-site, oversized and spam submissions before sending", async t => {
  const mock = t.mock.method(globalThis, "fetch", async () => { throw new Error(); });
  for (const invalid of [
    { firstName: "" }, { lastName: 42 }, { message: " " }, { callback: "maybe" },
    { email: "jo@example.org\r\nBcc: visitor@example.org" }, { email: "invalid" },
    { telephone: "123" }, { website: "spam" }, { to: "other@example.org" },
    { message: "a".repeat(3001) }, { message: "a".repeat(17000) },
  ]) assert.equal((await send({ ...valid, ...invalid })).status, 400);
  assert.equal((await send("{")).status, 400);
  assert.equal((await send(valid, { origin: "https://another.example" })).status, 403);
  assert.equal((await send(valid, { "content-type": "text/plain" })).status, 415);
  assert.equal(mock.mock.callCount(), 0);
});

test("SDK sends escaped fields once per idempotency key and fails safely", async t => {
  const original = { ...process.env };
  t.after(() => { process.env = original; });
  const destination = "info@paediatrictrainingsolutions.co.uk";
  process.env.RESEND_API_KEY = "test-only";
  process.env.ENQUIRY_FROM_EMAIL = "Enquiries <website@paediatrictrainingsolutions.co.uk>";
  process.env.ENQUIRY_TO_EMAIL = "other@example.org";
  const sent = new Map();
  let status = 200;
  const mock = t.mock.method(globalThis, "fetch", async (url, options) => {
    if (status === 0) throw new Error("private network details");
    if (status !== 200) return Response.json({ statusCode: status, name: "provider_error", message: "private" }, { status });
    const key = new Headers(options.headers).get("idempotency-key");
    if (!sent.has(key)) sent.set(key, JSON.parse(options.body));
    return Response.json({ id: "private-id" });
  });
  assert.equal((await send()).status, 503);
  assert.equal(mock.mock.callCount(), 0);
  process.env.ENQUIRY_TO_EMAIL = destination;
  const response = await send();
  assert.equal(response.status, 202);
  assert.deepEqual(await response.json(), { accepted: true });
  assert.equal((await send({ ...valid, firstName: " Jo " })).status, 202);
  assert.equal(sent.size, 2);
  const [[key, mail], [confirmationKey, confirmation]] = sent;
  assert.equal(confirmationKey, "confirmation-" + key);
  assert.equal([confirmation.to].flat()[0], valid.email);
  assert.equal([confirmation.reply_to].flat()[0], destination);
  assert.equal(confirmation.from, mail.from);
  assert.match(confirmation.subject, /Thank you for contacting Paediatric Training Solutions Ltd/);
  for (const body of [confirmation.html, confirmation.text]) {
    assert.ok(body.includes("received your enquiry"));
    assert.ok(!body.includes(valid.telephone) && !body.includes("Training &") && !body.includes("O'Neil"));
  }
  assert.match(key, /^[a-f0-9]{64}$/);
  assert.equal([mail.to].flat()[0], destination);
  assert.equal([mail.reply_to].flat()[0], valid.email);
  assert.ok(mail.text.includes(valid.message) && mail.text.includes(valid.telephone));
  assert.ok(mail.html.includes("&lt;img") && !mail.html.includes("<img"));
  assert.equal((await send({ ...valid, message: "A different enquiry" })).status, 202);
  assert.equal(sent.size, 4);
  for (status of [429, 403, 500, 0]) {
    const failure = await send();
    assert.equal(failure.status, status === 429 ? 429 : 502);
    assert.deepEqual(await failure.json(), { accepted: false });
  }
});

test("a confirmation retry never resends the business enquiry or changes its success", async t => {
  const original = { ...process.env };
  t.after(() => { process.env = original; });
  process.env.RESEND_API_KEY = "test-only";
  process.env.ENQUIRY_FROM_EMAIL = "website@paediatrictrainingsolutions.co.uk";
  process.env.ENQUIRY_TO_EMAIL = "info@paediatrictrainingsolutions.co.uk";
  const keys = [];
  const warnings = t.mock.method(console, "warn", () => {});
  t.mock.method(globalThis, "fetch", async (url, options) => {
    keys.push(new Headers(options.headers).get("idempotency-key"));
    if (keys.length === 1) return Response.json({ id: "business" });
    return Response.json({ statusCode: 503, message: "private" }, { status: 503 });
  });
  assert.equal((await send()).status, 202);
  assert.equal(keys.length, 3);
  assert.notEqual(keys[0], keys[1]);
  assert.equal(keys[1], keys[2]);
  assert.deepEqual(warnings.mock.calls[0].arguments, ["Enquiry confirmation could not be verified"]);
});

test("labelled test checks each message separately without logging personal data", async t => {
  const original = { ...process.env };
  t.after(() => { process.env = original; });
  process.env.RESEND_API_KEY = "test-only";
  process.env.ENQUIRY_FROM_EMAIL = "website@paediatrictrainingsolutions.co.uk";
  process.env.ENQUIRY_TO_EMAIL = "info@paediatrictrainingsolutions.co.uk";
  const logs = t.mock.method(console, "info", () => {});
  const subjects = [];
  t.mock.method(globalThis, "fetch", async (url, options) => {
    if (options.method === "POST") {
      subjects.push(JSON.parse(options.body).subject);
      return Response.json({ id: "message-" + subjects.length });
    }
    return Response.json({ last_event: String(url).endsWith("message-1") ? "delivered" : "bounced" });
  });
  assert.equal((await send({ ...valid, message: "[TEST] delivery" })).status, 202);
  assert.equal(subjects.length, 2);
  assert.ok(subjects.every(s => s.startsWith("[TEST] ")));
  assert.deepEqual(logs.mock.calls.map(c => c.arguments).sort(), [
    ["Confirmation test status", "bounced"], ["Enquiry test status", "delivered"],
  ]);
});
