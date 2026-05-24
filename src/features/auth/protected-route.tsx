import { useSessionStore } from '@/entities/auth'
import { routes } from '@/shared/configs/routs'
import { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'

type ProtectecRouteProps = {
  children: ReactNode
  forAuthorized: boolean
}

export const ProtectectedRoute = ({ children, forAuthorized }: ProtectecRouteProps) => {
  const isAuth = useSessionStore(s => s.isAuth)

  if (forAuthorized && !isAuth) return <Navigate to={routes.login()} replace />
  if (!forAuthorized && isAuth) return <Navigate to={routes.home()} replace />

  return children
}
