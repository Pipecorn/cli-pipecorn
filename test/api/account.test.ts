import { afterAll, afterEach, beforeAll, describe, expect, it } from "vitest";
import { http, HttpResponse } from "msw";
import { setupServer } from "msw/node";
import { PipecornClient } from "../../src/api/client.js";
import { Account } from "../../src/api/endpoints.js";

const BASE = "https://example.test/api/v2";

const context = {
  account: { plan: "scale", credits: { enrichment: 3000 } },
  personas: { total: 1, items: [{ uuid: "8e1dcba0-f0bb-4071-99fc-f18ba6559ccc", name: "VP Eng" }] },
  alerts: { active_count: 0, paused_count: 0, active: [] },
  lists: { total: 0, recent: [] },
  integrations: [],
  job_title_languages: ["fr", "en"],
};

const server = setupServer(http.get(`${BASE}/workspace_context`, () => HttpResponse.json(context)));

beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

const client = new PipecornClient({ apiKey: "good", baseUrl: BASE });

describe("Account.context", () => {
  it("reads GET /workspace_context", async () => {
    expect(await Account.context(client)).toEqual(context);
  });
});
