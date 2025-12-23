const BASE_URL = 'https://lorescape-backend-api-rkbar-b3ee0646cdb7.herokuapp.com/api/admin';

export async function apiFetch<T>(endpoint: string, token: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      ...options.headers,
      'X-Admin-Token': token,
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
}
