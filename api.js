/* API helper — the ONE place to change your backend base URL.
 * Every fetch in auth.js and marketplace.jsx goes through window.qadApiRequest. */
window.QAD_API_BASE = window.QAD_API_BASE || '/api';

  window.qadApiRequest = async function (path, options = {}) {
    const res = await fetch(`${window.QAD_API_BASE}${path}`, {
      headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
      credentials: 'include',
      ...options,
    });
    let data = null;
    try { data = await res.json(); } catch (_) { /* empty or non-JSON body */ }
    if (!res.ok) {
      throw new Error((data && data.message) || `Request failed (${res.status})`);
    }
    return data;
  };
