let cachedCsrfToken: string | null = null;
let inflightCsrfPromise: Promise<string | null> | null = null;

export function setCachedCsrfToken(token: string | null): void {
  cachedCsrfToken = token;
}

export async function ensureCsrfToken(forceRefresh = false): Promise<string | null> {
  if (!forceRefresh && cachedCsrfToken) {
    return cachedCsrfToken;
  }

  if (!forceRefresh && inflightCsrfPromise) {
    return inflightCsrfPromise;
  }

  inflightCsrfPromise = fetch('/api/csrf-token', {
    method: 'GET',
    credentials: 'same-origin',
    headers: { Accept: 'application/json' },
  })
    .then(async (res) => {
      if (!res.ok) return null;
      const data = await res.json().catch(() => null);
      const token =
        data && typeof data.csrfToken === 'string' && data.csrfToken.length > 0
          ? data.csrfToken
          : null;
      cachedCsrfToken = token;
      return token;
    })
    .catch(() => null)
    .finally(() => {
      inflightCsrfPromise = null;
    });

  return inflightCsrfPromise;
}

export async function secureFetch(
  input: RequestInfo | URL,
  init: RequestInit = {}
): Promise<Response> {
  const method = (init.method || 'GET').toUpperCase();
  const isMutating = method !== 'GET' && method !== 'HEAD' && method !== 'OPTIONS';

  const headers = new Headers(init.headers || {});
  if (isMutating) {
    const csrfToken = await ensureCsrfToken(false);
    if (csrfToken) {
      headers.set('X-CSRF-Token', csrfToken);
    }
  }

  const response = await fetch(input, {
    ...init,
    credentials: 'same-origin',
    headers,
  });

  if (isMutating && response.status === 403) {
    const cloned = response.clone();
    const errBody = await cloned.json().catch(() => null);
    if (errBody?.code === 'CSRF_INVALID') {
      const refreshedToken = await ensureCsrfToken(true);
      if (refreshedToken) {
        const retryHeaders = new Headers(init.headers || {});
        retryHeaders.set('X-CSRF-Token', refreshedToken);
        return fetch(input, {
          ...init,
          credentials: 'same-origin',
          headers: retryHeaders,
        });
      }
    }
  }

  return response;
}
