import { describe, expect, it } from "vitest";
import {
  getClientIp,
  isSafeInternalHref,
  readBoundedJson,
  sanitizeRedirectPath,
} from "./security";

describe("sanitizeRedirectPath", () => {
  it("keeps safe relative paths and query/hash fragments", () => {
    expect(sanitizeRedirectPath("/dashboard")).toBe("/dashboard");
    expect(sanitizeRedirectPath("/dashboard/projects?page=2#top")).toBe(
      "/dashboard/projects?page=2#top"
    );
  });

  it("blocks protocol-relative, backslash, and external open redirects", () => {
    expect(sanitizeRedirectPath("//evil.com")).toBe("/dashboard");
    expect(sanitizeRedirectPath("/\\evil.com")).toBe("/dashboard");
    expect(sanitizeRedirectPath("https://evil.com")).toBe("/dashboard");
    expect(sanitizeRedirectPath("/\nevil.com")).toBe("/dashboard");
    expect(sanitizeRedirectPath("/dashboard", "/home")).toBe("/dashboard");
    expect(sanitizeRedirectPath(null, "/home")).toBe("/home");
    expect(sanitizeRedirectPath("", "/home")).toBe("/home");
  });
});

describe("isSafeInternalHref", () => {
  it("accepts internal root-relative routes only", () => {
    expect(isSafeInternalHref("/dashboard/tasks")).toBe(true);
    expect(isSafeInternalHref("/tools/json-formatter?mode=pretty")).toBe(true);
    expect(isSafeInternalHref("https://evil.com")).toBe(false);
    expect(isSafeInternalHref("javascript:alert(1)")).toBe(false);
    expect(isSafeInternalHref("//evil.com")).toBe(false);
    expect(isSafeInternalHref("/\\evil.com")).toBe(false);
    expect(isSafeInternalHref(null)).toBe(false);
  });
});

describe("getClientIp", () => {
  it("prefers trusted edge proxy headers before x-forwarded-for", () => {
    const req = new Request("https://example.com", {
      headers: {
        "x-forwarded-for": "1.2.3.4, 5.6.7.8",
        "x-vercel-forwarded-for": "9.9.9.9",
      },
    });
    expect(getClientIp(req)).toBe("9.9.9.9");
  });

  it("falls back to x-forwarded-for or local-client", () => {
    const reqWithXff = new Request("https://example.com", {
      headers: { "x-forwarded-for": "10.0.0.1, 10.0.0.2" },
    });
    expect(getClientIp(reqWithXff)).toBe("10.0.0.1");

    const reqWithoutHeaders = new Request("https://example.com");
    expect(getClientIp(reqWithoutHeaders)).toBe("local-client");
  });
});

describe("readBoundedJson", () => {
  it("parses valid JSON within size cap", async () => {
    const req = new Request("https://example.com", {
      method: "POST",
      body: JSON.stringify({ hello: "world" }),
    });
    const res = await readBoundedJson(req, 1024);
    expect(res).toEqual({ ok: true, data: { hello: "world" } });
  });

  it("rejects payloads exceeding maxBytes with 413", async () => {
    const req = new Request("https://example.com", {
      method: "POST",
      body: JSON.stringify({ data: "a".repeat(200) }),
    });
    const res = await readBoundedJson(req, 64);
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.status).toBe(413);
    }
  });

  it("rejects malformed JSON with 400", async () => {
    const req = new Request("https://example.com", {
      method: "POST",
      body: "{bad-json",
    });
    const res = await readBoundedJson(req, 1024);
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.status).toBe(400);
    }
  });
});
