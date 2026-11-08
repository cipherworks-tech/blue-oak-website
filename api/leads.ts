import type { IncomingMessage, ServerResponse } from "node:http";

const allowedForms = new Set([
  "revenue-snapshot",
  "contact-message",
  "community-impact-us",
  "community-impact-application",
]);

function reply(res: ServerResponse, status: number, data: object) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  res.end(JSON.stringify(data));
}

export default async function handler(
  req: IncomingMessage,
  res: ServerResponse
) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return reply(res, 405, { ok: false, error: "Method not allowed." });
  }

  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (!webhook) {
    return reply(res, 503, {
      ok: false,
      error: "Form delivery is temporarily unavailable.",
    });
  }

  try {
    let raw = "";
    for await (const chunk of req) {
      raw += chunk.toString();
      if (raw.length > 16000) {
        return reply(res, 413, { ok: false, error: "Submission too large." });
      }
    }

    const data = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) {
      return reply(res, 400, { ok: false, error: "Invalid submission." });
    }

    if (!allowedForms.has(data._form)) {
      return reply(res, 400, { ok: false, error: "Invalid form." });
    }

    if (data.__hp) {
      return reply(res, 200, { ok: true });
    }

    const required = data._form.startsWith("community-impact")
      ? ["name", "businessName", "businessEmail", "phone",
         "mainChallenge", "whyApplying"]
      : ["name", "businessName", "businessEmail"];

    if (required.some((field) =>
      typeof data[field] !== "string" || !data[field].trim()
    )) {
      return reply(res, 400, {
        ok: false,
        error: "Required fields are missing.",
      });
    }

    if (data._form.startsWith("community-impact")) {
      const market = data._form === "community-impact-us" ? "US" : "JM";
      if (data.market !== market || data.consent !== true) {
        return reply(res, 400, {
          ok: false,
          error: "Invalid market or consent.",
        });
      }
    }

    const upstream = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...data,
        _source: "blueoakautomation.com",
        _ts: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!upstream.ok) {
      return reply(res, 502, {
        ok: false,
        error: "Unable to deliver submission.",
      });
    }

    return reply(res, 200, { ok: true });
  } catch {
    return reply(res, 502, {
      ok: false,
      error: "Unable to process submission.",
    });
  }
}
