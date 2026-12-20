// Cloudflare Pages Function: POST /api/chat
//
// Forwards a visitor's message to the n8n webhook and returns the reply.
// The webhook URL and secret are read from Cloudflare environment variables
// (N8N_WEBHOOK_URL, N8N_WEBHOOK_SECRET). They are never sent to the browser.
//
// This file only runs on Cloudflare Pages. The site is currently built for GitHub Pages,
// which does not run functions, so the widget stays hidden until hosting moves
// (see docs/plan/03-phase-5-chat-backend.md).

const MAX_MESSAGE_LENGTH = 1000;
const MAX_REPLY_LENGTH = 2000;
const TIMEOUT_MS = 20000;
const FALLBACK_REPLY =
  'अभी उत्तर नहीं दे पा रहे हैं। कृपया हमें फ़ोन या WhatsApp पर संपर्क करें।';

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
    },
  });
}

export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'bad_request' }, 400);
  }

  const message =
    typeof body?.message === 'string' ? body.message.trim().slice(0, MAX_MESSAGE_LENGTH) : '';
  const sessionId = typeof body?.sessionId === 'string' ? body.sessionId.slice(0, 64) : '';
  if (!message || !sessionId) {
    return json({ error: 'bad_request' }, 400);
  }

  if (!env.N8N_WEBHOOK_URL || !env.N8N_WEBHOOK_SECRET) {
    return json({ reply: FALLBACK_REPLY, error: 'not_configured' }, 503);
  }

  try {
    const res = await fetch(env.N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-chat-secret': env.N8N_WEBHOOK_SECRET,
      },
      body: JSON.stringify({ message, sessionId }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!res.ok) {
      return json({ reply: FALLBACK_REPLY, error: 'upstream' }, 502);
    }
    const data = await res.json();
    const reply =
      typeof data?.reply === 'string' && data.reply.trim()
        ? data.reply.slice(0, MAX_REPLY_LENGTH)
        : FALLBACK_REPLY;
    return json({ reply });
  } catch {
    return json({ reply: FALLBACK_REPLY, error: 'unreachable' }, 502);
  }
}
