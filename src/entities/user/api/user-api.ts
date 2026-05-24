import { Role } from '@/entities/role'
import type { TUser, TUserListApiResponse } from '../model/types'
import { apiRequest } from '@/shared/libs/api'

export type TGetUsersApiParams = {
  role?: Role[]
  isActive?: boolean
  salon_id?: string
  limit?: string
  page?: string
  ordering?: keyof Omit<TUser, 'role_display'>
}

export const getAllUsers = async ({ role, isActive, salon_id, limit = '1000', page }: TGetUsersApiParams) => {
  const params = new URLSearchParams()

  if (limit !== undefined) {
    params.append('limit', limit)
  }

  if (page !== undefined) {
    params.append('page', page)
  }

  if (isActive !== undefined) {
    params.append('is_active', isActive.toString())
  }

  if (role !== undefined) {
    params.append('roles', role.toString())
  }

  if (salon_id !== undefined) {
    params.append('salon_id', salon_id)
  }

  const query = params.toString()

  return apiRequest<TUserListApiResponse>(`/api/users${query ? `?${query}` : '/'}`)
}

// Хэлперы для получения определенных групп пользователей с правильными параметрами
export const getActiveAdmins = async (params?: Omit<TGetUsersApiParams, 'isActive' | 'role'>) => {
  return getAllUsers({
    ...params,
    isActive: true,
    role: [Role.Admin] // Используем Role.Admin
  })
}

export const getActiveEmployees = async (params?: Omit<TGetUsersApiParams, 'isActive' | 'role'>) => {
  return getAllUsers({
    ...params,
    isActive: true,
    role: [Role.User] // Используем Role.User
  })
}

// Получение списка салонов из пользователей (уникальные)
export const extractUniqueSalons = (users: TUser[]): { id: string; name: string }[] => {
  const salonsMap = new Map<string, { id: string; name: string }>()

  users.forEach(user => {
    if (user.salon && user.salon.id && user.salon.name) {
      salonsMap.set(user.salon.id.toString(), {
        id: user.salon.id.toString(),
        name: user.salon.name
      })
    }
  })

  return Array.from(salonsMap.values())
}
