import { Role } from '@/entities/role'

export type TUser = {
  id: string | number
  full_name: string
  email: string
  role: Role | string
  role_display?: string
  salon?: {
    id: string | number
    name: string
    img?: string
  } | null
  is_active?: boolean
  telegram?: string
}

export type TCurrentUserStore = {
  user: TUser | null
  setUser: (userData: TUser) => void
  deleteUser: () => void
}

//TODO: переделать, когда будет окончательный TUser
export type TUserListApiResponse = {
  count: number
  next: string | null
  previous: string | null
  results: Omit<TUser, 'role_display'>[]
}
