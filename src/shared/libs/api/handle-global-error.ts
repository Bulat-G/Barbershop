import { ApiError } from './api-error-types'
import { notification } from '../notifications'

let isUnauthorizedHandling = false

export function handleGlobalError(
  error: unknown,
  options?: {
    clearSession: () => void
    deleteUser: () => void
  }
) {
  if (error instanceof ApiError) {
    if (error.status === 401 && !isUnauthorizedHandling) {
      isUnauthorizedHandling = true
      options?.clearSession()
      options?.deleteUser()
      notification.show({
        title: 'Время вашей сессии завершилось.',
        message: 'Пожалуйста, войдите снова.',
        type: 'info'
      })
      isUnauthorizedHandling = false
    }

    if (error.status === 403) {
      notification.show({
        title: 'Нет доступа.',
        message: 'У вас недостаточно прав для выполнения данного действия.',
        type: 'error'
      })
    }

    if (error.status && error.status >= 500) {
      notification.show({
        title: 'Что-то пошло не так.',
        message: 'Пожалуйста, попробуйте снова.',
        type: 'error'
      })
    }

    if (error.isNetworkError) {
      notification.show({
        title: 'Проблема с соединением.',
        message: 'Пожалуйста, попробуйте снова.',
        type: 'error'
      })
    }
  }
}
