import { ApiError, apiRequest, handleGlobalError } from '@/shared/libs/api'
import { LoginFormData } from '@/shared/schema'
import { TAuthResponse } from '../model/types'
import { createApiClient } from '@/shared/libs/api'

const api = createApiClient()

export const loginUser = async (data: LoginFormData): Promise<TAuthResponse> => {
  const response = await api.fetch('/api/auth/login/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email: data.login,
      password: data.password
    })
  })

  if (!response.ok) {
    if (response.status === 400 || response.status === 401) {
      const errorData = await response.json()

      if (errorData.non_field_errors && Array.isArray(errorData.non_field_errors)) {
        throw new Error(errorData.non_field_errors[0])
      }
      if (errorData.message) {
        throw new Error(errorData.message)
      }
      if (errorData.detail) {
        throw new Error(errorData.detail)
      }

      throw new Error('Неверный email или пароль')
    }

    if (response.status >= 500) {
      handleGlobalError(new ApiError({ message: 'Ошибка авторизации', status: response.status }))
    }

    throw new Error('Ошибка авторизации')
  }

  const result = await response.json()

  if (result.success && result.user) {
    return result.user
  }

  return result
}

export const logoutUser = async () => {
  return apiRequest(`/api/auth/logout/`, {
    method: 'POST'
  })
}
