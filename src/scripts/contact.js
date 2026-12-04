const ENDPOINT = 'https://api.web3forms.com/submit';

/**
 * Sends a contact message through Web3Forms.
 * @param {Record<string, string>} data form fields (name, email, topic, message, botcheck)
 * @param {{ key: string, fetchImpl?: typeof fetch }} options
 * @returns {Promise<{ ok: boolean }>}
 */
export async function submitContact(data, { key, fetchImpl = globalThis.fetch } = { key: '' }) {
  if (data.botcheck) return { ok: true };
  if (!key) return { ok: false };
  try {
    const res = await fetchImpl(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: key,
        subject: `Novo contacto pelo site: ${data.topic || 'Geral'}`,
        from_name: 'rodrigogarciacardoso.com',
        name: data.name,
        email: data.email,
        topic: data.topic,
        message: data.message,
      }),
    });
    const body = await res.json().catch(() => ({}));
    return { ok: Boolean(res.ok && body.success) };
  } catch {
    return { ok: false };
  }
}
