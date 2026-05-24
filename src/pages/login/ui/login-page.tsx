import { LoginForm, loginUser, useSessionStore, SESSION_COOKIE_NAME, SESSION_DURATION } from '@/entities/auth'
import { USER_COOKIE_NAME, useCurrentUserStore } from '@/entities/user'
import { cookieHandler } from '@/shared/libs/cookie'
import { LoginFormData } from '@/shared/schema'
import { routes } from '@/shared/configs/routs'

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Title, Text } from '@mantine/core'
import styles from './styles.module.scss'

const LoginPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()
  const setSessionFromCookie = useSessionStore(state => state.setSessionFromCookie)

  const handleSubmit = async (data: LoginFormData) => {
    setIsLoading(true)
    setError(null)

    try {
      const user = await loginUser(data)

      cookieHandler.set(
        SESSION_COOKIE_NAME,
        {
          isAuth: true,
          user: {
            id: user.id,
            full_name: user.full_name,
            email: user.email,
            role: user.role,
            authDate: new Date()
          }
        },
        { maxAge: SESSION_DURATION, path: '/' }
      )

      const userData = {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        role: user.role,
        role_display: user.role_display,
        salon: user.salon || null,
        is_active: user.is_active,
        telegram: user.telegram
      }

      cookieHandler.set(USER_COOKIE_NAME, userData, { maxAge: SESSION_DURATION, path: '/' })
      useCurrentUserStore.getState().setUser(userData)

      setSessionFromCookie({
        isAuth: true,
        user: {
          id: user.id,
          full_name: user.full_name,
          email: user.email,
          role: user.role,
          authDate: new Date()
        }
      })

      navigate(routes.tasks())
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Неизвестная ошибка'
      setError(errorMessage)
      console.error('Ошибка авторизации:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={styles.loginPage}>
      <Title order={1}>Авторизация</Title>
      {error && (
        <Text c="red" size="sm" mt="xs">
          {error}
        </Text>
      )}
      <LoginForm onSubmit={handleSubmit} isLoading={isLoading} />
    </div>
  )
}

export default LoginPage
