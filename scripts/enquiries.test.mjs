import assert from "node:assert/strict";
import { test } from "node:test";
import { handleEnquiry } from "../src/app/api/enquiry/service.ts";

const valid = {
  firstName: "Jo", lastName: "O'Neil", email: "jo@example.org",
  telephone: "+44 (0) 1234 567890", callback: "Yes", website: "",
  message: "Training & consultancy\n<img src=x>",
};
const origin = "https://example.org";
const send = (body = valid, headers = {}) => handleEnquiry(new Request(origin + "/api/enquiry", {
  method: "POST", headers: { origin, "content-type": "application/json", ...headers },
  body: typeof body === "string" ? body : JSON.stringify(body),
}), () => { throw new Error("Unexpected status check"); });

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
  assert.equal(sent.size, 1);
  const [[key, mail]] = sent;
  assert.match(key, /^[a-f0-9]{64}$/);
  assert.equal([mail.to].flat()[0], destination);
  assert.equal([mail.reply_to].flat()[0], valid.email);
  assert.ok(mail.text.includes(valid.message) && mail.text.includes(valid.telephone));
  assert.ok(mail.html.includes("&lt;img") && !mail.html.includes("<img"));
  assert.equal((await send({ ...valid, message: "A different enquiry" })).status, 202);
  assert.equal(sent.size, 2);
  for (status of [429, 403, 500, 0]) {
    const failure = await send();
    assert.equal(failure.status, status === 429 ? 429 : 502);
    assert.deepEqual(await failure.json(), { accepted: false });
  }
});
