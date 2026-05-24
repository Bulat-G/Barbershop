import { useSessionStore } from '@/entities/auth'
import { useCurrentUserStore } from '@/entities/user'
import { handleGlobalError } from '@/shared/libs/api'
import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // отключает автоматический перезапрос данных при возвращении на вкладку браузера
      staleTime: 5 * 60 * 1000, // время жизни кэша 5 минут
      retry: 1 // количество попыток повторного запроса при ошибке
    }
  },
  queryCache: new QueryCache({
    onError: error => {
      handleGlobalError(error, {
        clearSession: () => useSessionStore.getState().clearSession(),
        deleteUser: () => useCurrentUserStore.getState().deleteUser()
      }) //глобальная обработка 401, 403 и серверных ошибок
    }
  }),
  mutationCache: new MutationCache({
    onError: error => {
      handleGlobalError(error, {
        clearSession: () => useSessionStore.getState().clearSession(),
        deleteUser: () => useCurrentUserStore.getState().deleteUser()
      }) //глобальная обработка 401, 403 и серверных ошибок
    }
  })
})
