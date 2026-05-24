import { createApiClient } from './api-client'
import { ApiError, ApiErrorPayload } from './api-error-types'

/**
 * //Пример использования:
 *
 * // GET запрос
 * const getAllSalons = async () => {
  return apiRequest<ISalon[]>(`/salons/`)
  }
 *
 * // DELETE запрос
 * const deleteSalon = async (id: number | string) => {
  return apiRequest(`/salons/${id}`, {
    method: 'DELETE'
    })
  }
 */

const api = createApiClient()

export const apiRequest = async <T>(endpoint: string, options?: RequestInit): Promise<T | null> => {
  try {
    const res = await api.fetch(endpoint, options)
    const isJson = res.headers.get('content-type')?.includes('application/json')

    let data: unknown = null
    if (res.status !== 204) {
      try {
        data = isJson ? await res.json() : await res.text()
      } catch {
        data = null
      }
    }

    if (!res.ok) {
      const errorPayload = data && typeof data === 'object' ? data : null

      throw new ApiError({
        message: (errorPayload as ApiErrorPayload)?.message ?? (typeof data === 'string' ? data : res.statusText),
        status: res.status,
        code: (errorPayload as ApiErrorPayload)?.code,
        errors: errorPayload ?? undefined
      })
    }
    return data as T
  } catch (err) {
    if (err instanceof TypeError) {
      throw new ApiError({ message: 'Ошибка соединения', isNetworkError: true })
    }

    throw err
  }
}
