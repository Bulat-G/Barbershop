/**
 * //Пример использования:
 *
 * const api = createApiClient('https://api.example.com');
 *
 * // GET запрос
 * const response = await api.fetch('/users');
 * const users = await response.json();
 *
 * // POST запрос
 * const response = await api.fetch('/users', {
 *   method: 'POST',
 *   body: JSON.stringify({ name: 'John' })
 * });
 */

export interface ApiClient {
  fetch(endpoint: string, options?: RequestInit): Promise<Response>
}

export function createApiClient(
  defaultHeaders: Record<string, string> = {
    'Content-Type': 'application/json'
  }
): ApiClient {
  const baseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'

  function getCsrfToken() {
    const cookieValue = document.cookie.split('; ').find(row => row.startsWith('csrftoken='))
    return cookieValue ? cookieValue.split('=')[1] : ''
  }

  return {
    async fetch(endpoint: string, options: RequestInit = {}): Promise<Response> {
      // Собираем полный URL
      const url = `${baseUrl}${endpoint}`

      // Объединяем заголовки
      const headers =
        options.method && options.method !== 'GET'
          ? {
              ...defaultHeaders,
              ...options.headers,
              'X-CSRFToken': getCsrfToken()
            }
          : { ...defaultHeaders, ...options.headers }

      // Выполняем запрос
      return fetch(url, {
        ...options,
        headers
      })
    }
  }
}
