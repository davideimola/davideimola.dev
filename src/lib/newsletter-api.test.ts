import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { saveIssue, testIssue } from "./newsletter-api";

const fetchMock = vi.fn();
vi.stubGlobal("fetch", fetchMock);

function respond(status: number, body: unknown = {}) {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
    text: async () => JSON.stringify(body),
  };
}

const issueState = {
  slug: "2026-11",
  subject: "November",
  status: "draft",
  tested: true,
  adminUrl: "https://news.example.com/admin/issues/2026-11",
};

beforeEach(() => {
  vi.stubEnv("NEWSLETTER_API_URL", "https://news.example.com/");
  vi.stubEnv("NEWSLETTER_API_KEY", "test-key");
  fetchMock.mockReset().mockResolvedValue(respond(200, issueState));
});

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("issues", () => {
  it("sends the API key as a bearer token", async () => {
    await testIssue("2026-11");

    expect(fetchMock.mock.calls[0][1].headers.Authorization).toBe("Bearer test-key");
  });

  it("throws without calling anything when the env is missing", async () => {
    vi.stubEnv("NEWSLETTER_API_KEY", "");

    await expect(testIssue("2026-11")).rejects.toThrow(/NEWSLETTER_API_KEY/);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("saves an issue with PUT and returns its state", async () => {
    fetchMock.mockResolvedValue(respond(200, issueState));

    const state = await saveIssue({ slug: "2026-11", subject: "November", html: "<p>x</p>" });

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://news.example.com/api/issues/2026-11");
    expect(init.method).toBe("PUT");
    expect(JSON.parse(init.body)).toEqual({ subject: "November", html: "<p>x</p>" });
    expect(state.adminUrl).toBe(issueState.adminUrl);
  });

  it("test-sends with a POST and no body", async () => {
    fetchMock.mockResolvedValue(respond(200, issueState));

    await testIssue("2026-11");

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe("https://news.example.com/api/issues/2026-11/test");
    expect(init.method).toBe("POST");
    expect(init.body).toBeUndefined();
  });

  it("says so when the issue has already been sent", async () => {
    fetchMock.mockResolvedValue(respond(409, { error: "already_sent" }));

    await expect(saveIssue({ slug: "2026-11", subject: "x", html: "x" })).rejects.toThrow(
      /already been sent/
    );
  });

  it("surfaces the service's reason on any other refusal", async () => {
    fetchMock.mockResolvedValue(respond(400, { error: "no_unsubscribe_url" }));

    await expect(saveIssue({ slug: "2026-11", subject: "x", html: "x" })).rejects.toThrow(
      /no_unsubscribe_url/
    );
  });
});
