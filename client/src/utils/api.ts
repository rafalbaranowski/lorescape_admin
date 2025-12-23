const BASE_URL = 'https://lorescape-backend-api-rkbar-b3ee0646cdb7.herokuapp.com/api/admin';

export async function apiFetch<T>(
  endpoint: string,
  token: string,
  options: RequestInit & { params?: Record<string, string | number | boolean> } = {}
): Promise<T> {
  const { params, ...fetchOptions } = options;
  let url = `${BASE_URL}${endpoint}`;

  if (params) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      searchParams.append(key, String(value));
    });
    url += `?${searchParams.toString()}`;
  }

  const response = await fetch(url, {
    ...fetchOptions,
    headers: {
      ...fetchOptions.headers,
      'X-Admin-Token': token,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  if (response.status === 204) {
    return {} as T;
  }

  const text = await response.text();
  return text ? JSON.parse(text) : {} as T;
}
