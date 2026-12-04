const COOKIE_NAME = "tarbiyah_visitor";
const ONE_YEAR = 60 * 60 * 24 * 365;

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      ...extraHeaders,
    },
  });
}

function getCookie(request, name) {
  const raw = request.headers.get("Cookie") || "";

  for (const part of raw.split(";")) {
    const separator = part.indexOf("=");
    if (separator === -1) continue;

    const key = part.slice(0, separator).trim();
    if (key !== name) continue;

    return decodeURIComponent(part.slice(separator + 1).trim());
  }

  return "";
}

function validName(value) {
  if (typeof value !== "string") return null;

  const name = value.normalize("NFKC").replace(/\s+/g, " ").trim();
  if (!name || name.length > 40) return null;
  if (!/^[\p{L}\p{M}\p{N}][\p{L}\p{M}\p{N} .'\-’]{0,39}$/u.test(name)) return null;

  return name;
}

async function validVisitor(request, env) {
  const id = getCookie(request, COOKIE_NAME);
  if (!id || !/^[0-9a-f-]{36}$/i.test(id)) return null;

  return env.DB.prepare("SELECT id, name FROM visitors WHERE id = ?1 LIMIT 1")
    .bind(id)
    .first();
}

async function handleVisitorName(request, env, url) {
  if (request.method !== "POST") {
    return json({ ok: false, error: "Method not allowed" }, 405, { Allow: "POST" });
  }

  const origin = request.headers.get("Origin");
  if (origin && origin !== url.origin) {
    return json({ ok: false, error: "Cross-site request blocked" }, 403);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON" }, 400);
  }

  const name = validName(body?.name);
  if (!name) {
    return json(
      { ok: false, error: "Enter a valid name or nickname (1–40 characters)." },
      400,
    );
  }

  let id = getCookie(request, COOKIE_NAME);
  let existing = null;

  if (/^[0-9a-f-]{36}$/i.test(id)) {
    existing = await env.DB.prepare("SELECT id FROM visitors WHERE id = ?1 LIMIT 1")
      .bind(id)
      .first();
  }

  if (existing) {
    await env.DB.prepare(
      "UPDATE visitors SET name = ?1, last_seen = CURRENT_TIMESTAMP WHERE id = ?2",
    )
      .bind(name, id)
      .run();
  } else {
    id = crypto.randomUUID();
    await env.DB.prepare(
      "INSERT INTO visitors (id, name, first_seen, last_seen, visits) VALUES (?1, ?2, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP, 1)",
    )
      .bind(id, name)
      .run();
  }

  return json(
    { ok: true },
    200,
    {
      "Set-Cookie": `${COOKIE_NAME}=${encodeURIComponent(id)}; Path=/; Max-Age=${ONE_YEAR}; HttpOnly; Secure; SameSite=Lax`,
    },
  );
}

async function handleHealth(env) {
  try {
    await env.DB.prepare("SELECT 1").first();
    return json({ ok: true });
  } catch {
    return json({ ok: false }, 503);
  }
}

async function serveWelcome(request, env, url) {
  const gateUrl = new URL("/welcome", url.origin);
  const gate = await env.ASSETS.fetch(new Request(gateUrl, request));
  const headers = new Headers(gate.headers);
  headers.set("cache-control", "no-store");

  return new Response(gate.body, {
    status: gate.status,
    headers,
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/visitor-name") {
      return handleVisitorName(request, env, url);
    }

    if (url.pathname === "/api/health") {
      return handleHealth(env);
    }

    // Cloudflare Static Assets canonicalizes welcome.html to /welcome, so
    // this route must bypass the normal visitor authentication gate.
    if (
      request.method === "GET" &&
      (url.pathname === "/welcome" || url.pathname === "/welcome.html")
    ) {
      return serveWelcome(request, env, url);
    }

    const acceptsHtml = (request.headers.get("Accept") || "").includes("text/html");

    if (request.method === "GET" && acceptsHtml) {
      let visitor;

      try {
        visitor = await validVisitor(request, env);
      } catch {
        return new Response("Tarbiyah is temporarily unavailable.", {
          status: 503,
          headers: {
            "content-type": "text/plain; charset=utf-8",
            "cache-control": "no-store",
          },
        });
      }

      if (!visitor) {
        return serveWelcome(request, env, url);
      }

      env.DB.prepare(
        "UPDATE visitors SET last_seen = CURRENT_TIMESTAMP, visits = visits + 1 WHERE id = ?1",
      )
        .bind(visitor.id)
        .run()
        .catch(() => {});
    }

    return env.ASSETS.fetch(request);
  },
};
