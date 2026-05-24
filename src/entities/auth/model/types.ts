import { TUser } from '@/entities/user'

export type TAuthResponse = TUser & {
  position?: string
  is_admin_manager?: boolean
  is_super_admin?: boolean
  role_display?: string
}

export type TSession = {
  isAuth: boolean
  user?: Pick<TUser, 'id' | 'full_name' | 'email' | 'role' | 'salon'> & {
    authDate: Date
  }
}

export type TSessionStore = TSession & {
  setSessionFromCookie: (session: TSession) => void
  clearSession: () => void
}
