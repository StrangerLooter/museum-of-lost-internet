import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import {
  getValidSandboxOrigin,
  isValidReconstructionSlug,
  validateExternalHttpUrl,
} from "../security/url-guard";
import { CdxQueryParamsSchema, SubmissionInputSchema } from "../domain/schemas";
import { POST as submissionsPost } from "@/app/api/submissions/route";
import { GET as cdxGet } from "@/app/api/archive/cdx/route";

describe("URL & SSRF Security Guards", () => {
  it("rejects non-HTTP protocols and private/loopback SSRF targets", () => {
    expect(validateExternalHttpUrl("javascript:alert(1)").valid).toBe(false);
    expect(validateExternalHttpUrl("data:text/html,<script>1</script>").valid).toBe(false);
    expect(validateExternalHttpUrl("http://localhost:3000/admin").valid).toBe(false);
    expect(validateExternalHttpUrl("http://127.0.0.1/").valid).toBe(false);
    expect(validateExternalHttpUrl("http://169.254.169.254/latest/meta-data/").valid).toBe(false);
    expect(validateExternalHttpUrl("http://10.0.0.5/").valid).toBe(false);
    expect(validateExternalHttpUrl("http://192.168.1.1/").valid).toBe(false);
    expect(validateExternalHttpUrl("http://[::ffff:127.0.0.1]/").valid).toBe(false);
    expect(validateExternalHttpUrl("http://[::]/").valid).toBe(false);
    expect(validateExternalHttpUrl("http://[fd12::1]/").valid).toBe(false);
    expect(validateExternalHttpUrl("http://100.64.0.1/").valid).toBe(false);
    expect(validateExternalHttpUrl("http://app.localhost/").valid).toBe(false);
    expect(validateExternalHttpUrl("http://localhost./").valid).toBe(false);
    expect(validateExternalHttpUrl("https://user:pass@example.com").valid).toBe(false);

    expect(validateExternalHttpUrl("https://web.archive.org/web/1996/http://geocities.com").valid).toBe(true);
    expect(validateExternalHttpUrl("http://www.geocities.com/").valid).toBe(true);
  });

  it("validates reconstruction slugs and cross-origin sandbox URLs", () => {
    expect(isValidReconstructionSlug("geocities-area51-1998")).toBe(true);
    expect(isValidReconstructionSlug("../secret")).toBe(false);
    expect(isValidReconstructionSlug("foo/bar")).toBe(false);

    expect(getValidSandboxOrigin("https://sandbox.museum-content.org", "https://museum.org")).toBe(
      "https://sandbox.museum-content.org"
    );
    expect(getValidSandboxOrigin("https://museum.org", "https://museum.org")).toBeNull();
    expect(getValidSandboxOrigin("http://insecure-remote.example.com")).toBeNull();
    expect(getValidSandboxOrigin(undefined)).toBeNull();
  });
});

describe("Schema Hardening", () => {
  it("enforces CDX parameter bounds and safe collapse values", () => {
    expect(
      CdxQueryParamsSchema.safeParse({
        url: "http://www.geocities.com",
        limit: 500,
      }).success
    ).toBe(false);

    expect(
      CdxQueryParamsSchema.safeParse({
        url: "http://127.0.0.1",
        limit: 10,
      }).success
    ).toBe(false);

    expect(
      CdxQueryParamsSchema.safeParse({
        url: "http://www.geocities.com",
        limit: 25,
        collapse: "timestamp:8",
      }).success
    ).toBe(true);
  });

  it("rejects honeypot-filled submissions", () => {
    const res = SubmissionInputSchema.safeParse({
      title: "Tripod",
      url: "http://www.tripod.lycos.com",
      type: "NEW_ENTRY",
      eraSlug: "1996-2000-commercial-boom",
      sourceUrl: "https://web.archive.org/web/*/http://www.tripod.lycos.com/",
      notes: "1990s personal homepage hosting pioneer acquired by Lycos.",
      contributorName: "@historian",
      websiteHp: "https://spam.example.com",
    });
    expect(res.success).toBe(false);
  });
});

describe("API Route Security", () => {
  it("rejects SSRF attempts on /api/archive/cdx", async () => {
    const req = new NextRequest("http://localhost:3000/api/archive/cdx?url=http://169.254.169.254/latest");
    const res = await cdxGet(req);
    expect(res.status).toBe(400);
  });

  it("rejects cross-origin CSRF and oversized payloads on /api/submissions", async () => {
    const csrfReq = new NextRequest("http://localhost:3000/api/submissions", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        host: "localhost:3000",
        origin: "https://evil.example.com",
      },
      body: JSON.stringify({}),
    });
    const csrfRes = await submissionsPost(csrfReq);
    expect(csrfRes.status).toBe(403);

    const largeReq = new NextRequest("http://localhost:3000/api/submissions", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-forwarded-for": "198.51.100.10",
      },
      body: JSON.stringify({ padding: "a".repeat(20_000) }),
    });
    const largeRes = await submissionsPost(largeReq);
    expect(largeRes.status).toBe(413);
  });

  it("returns demonstration mode (persisted: false) and enforces rate limit on /api/submissions", async () => {
    const validBody = JSON.stringify({
      title: "Angelfire",
      url: "http://www.angelfire.com",
      type: "NEW_ENTRY",
      eraSlug: "1996-2000-commercial-boom",
      sourceUrl: "https://web.archive.org/web/*/http://www.angelfire.com/",
      notes: "Early personal homepage hosting service from the 1990s.",
      contributorName: "@archivist",
      websiteHp: "",
    });

    for (let i = 0; i < 5; i++) {
      const req = new NextRequest("http://localhost:3000/api/submissions", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-forwarded-for": "203.0.113.42",
        },
        body: validBody,
      });
      const res = await submissionsPost(req);
      expect(res.status).toBe(201);
      const json = (await res.json()) as { persisted: boolean; mode: string };
      expect(json.persisted).toBe(false);
      expect(json.mode).toBe("demonstration");
    }

    const rateLimitedReq = new NextRequest("http://localhost:3000/api/submissions", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-forwarded-for": "203.0.113.42",
      },
      body: validBody,
    });
    const limitedRes = await submissionsPost(rateLimitedReq);
    expect(limitedRes.status).toBe(429);
    expect(limitedRes.headers.get("Retry-After")).toBeTruthy();
  });
});
