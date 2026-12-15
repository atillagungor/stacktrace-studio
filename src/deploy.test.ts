import { describe, expect, it } from "vitest";
import indexHtml from "../index.html?raw";
import headers from "../public/_headers?raw";

async function sha256Base64(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return btoa(String.fromCharCode(...new Uint8Array(digest)));
}

describe("deployment headers", () => {
  it("CSP allows exactly the inline theme script in index.html", async () => {
    const scripts = [...indexHtml.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
    expect(scripts).toHaveLength(1);
    const hash = `sha256-${await sha256Base64(scripts[0])}`;
    expect(headers, `update the hash in public/_headers to '${hash}'`).toContain(`'${hash}'`);
  });

  it("CSP blocks all network requests from page code", () => {
    expect(headers).toContain("connect-src 'none'");
    expect(headers).toContain("default-src 'self'");
  });
});
