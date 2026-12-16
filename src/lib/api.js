const rawBase = import.meta.env.VITE_API_BASE_URL?.trim() ?? '';
export const API_BASE = rawBase.replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(message, { status = 0, fields = null, cause = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.fields = fields;
    this.cause = cause;
  }
}

async function request(path, { method = 'GET', body, timeout = 5000 } = {}) {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeout);

  try {
    const response = await fetch(`${API_BASE}${path}`, {
      method,
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
    });

    const contentType = response.headers.get('content-type') ?? '';
    const payload = contentType.includes('application/json') ? await response.json() : null;

    if (!response.ok) {
      throw new ApiError(payload?.message || `Request failed with status ${response.status}.`, {
        status: response.status,
        fields: payload?.fieldErrors ?? null,
      });
    }

    if (!payload) {
      throw new ApiError('The API returned an unexpected response.');
    }

    return payload;
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new ApiError('The API did not respond in time.', { cause: error });
    }
    if (error instanceof ApiError) throw error;
    throw new ApiError('The API is unreachable.', { cause: error });
  } finally {
    window.clearTimeout(timer);
  }
}

export const api = {
  getProfile: () => request('/api/profile'),
  getSkills: () => request('/api/skills'),
  getProjects: () => request('/api/projects'),
  getProject: (slug) => request(`/api/projects/${encodeURIComponent(slug)}`),
  getCertificates: () => request('/api/certificates'),
  getTimeline: () => request('/api/timeline'),
  getHealth: () => request('/api/health', { timeout: 3000 }),
  submitContact: (payload) =>
    request('/api/contact', { method: 'POST', body: payload, timeout: 12000 }),
};
