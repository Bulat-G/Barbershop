import { useQuery } from '@tanstack/react-query'
import { getAllUsers, getActiveAdmins, getActiveEmployees, TGetUsersApiParams, extractUniqueSalons } from './user-api'

export const useUsersQuery = (params: TGetUsersApiParams) =>
  useQuery({
    queryKey: ['users'],
    queryFn: () => getAllUsers(params)
  })

// Хук для получения активных администраторов (admin_manager)
export const useActiveAdminsQuery = (params?: Omit<TGetUsersApiParams, 'isActive' | 'role'>) =>
  useQuery({
    queryKey: ['users', 'admins', params],
    queryFn: () => getActiveAdmins(params)
  })

// Хук для получения активных сотрудников (user)
export const useActiveEmployeesQuery = (params?: Omit<TGetUsersApiParams, 'isActive' | 'role'>) =>
  useQuery({
    queryKey: ['users', 'employees', params],
    queryFn: () => getActiveEmployees(params)
  })

// Хук для получения всех активных пользователей (любых ролей)
export const useActiveUsersQuery = (params?: Omit<TGetUsersApiParams, 'isActive'>) =>
  useQuery({
    queryKey: ['users', 'active', params],
    queryFn: () => getAllUsers({ ...params, isActive: true })
  })

// Хук для получения списка салонов из данных пользователей
export const useSalonsFromUsersQuery = (params?: Omit<TGetUsersApiParams, 'isActive'>) => {
  const query = useActiveUsersQuery(params)

  return {
    ...query,
    salons: query.data ? extractUniqueSalons(query.data.results) : []
  }
}
