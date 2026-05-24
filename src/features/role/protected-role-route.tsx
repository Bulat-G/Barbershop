import { useSessionStore } from '@/entities/auth'
import { hasAccess, Permission } from '@/entities/role'
import { routes } from '@/shared/configs/routs'
import { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'

type ProtectecRouteProps = {
  children: ReactNode
  permissionFor: Permission
}

export const ProtectectedRoleRoute = ({ children, permissionFor }: ProtectecRouteProps) => {
  const user = useSessionStore(s => s.user)
  const role = user?.role

  const isAllowed = role ? hasAccess(role, permissionFor) : false

  if (!isAllowed) return <Navigate to={routes.home()} replace />

  return children
}
