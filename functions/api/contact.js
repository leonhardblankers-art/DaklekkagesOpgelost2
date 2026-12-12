import sendContact from '../../api/contact.js';

export async function onRequest({ request, env }) {
  if (request.method !== 'POST') {
    return Response.json({ error: 'Method not allowed' }, {
      status: 405,
      headers: { Allow: 'POST' }
    });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return Response.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  const response = {
    status(code) {
      return { json: (payload) => Response.json(payload, { status: code }) };
    }
  };

  return sendContact({ method: request.method, body }, response, env);
}
