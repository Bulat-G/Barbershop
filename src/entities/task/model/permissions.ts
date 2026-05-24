import { Task, TaskStatus } from './types'
import { Role } from '@/entities/role'

interface UserWithRole {
  role: Role
  salon?: {
    id: string | number
  } | null
}

function hasTaskSalonAccess(user: UserWithRole, task: Task): boolean {
  if (user.role === Role.Superadmin) return true

  const userSalonId = user.salon?.id
  if (!userSalonId) return true
  if (task.salon_id === null) return true

  return String(userSalonId) === String(task.salon_id)
}

export function canCreateTask(user: UserWithRole, salon?: { id: string | number }): boolean {
  if (user.role === Role.Superadmin) return true
  if (user.role === Role.Admin) {
    if (!user.salon?.id) return true
    return String(user.salon.id) === String(salon?.id)
  }
  return false
}

export function canEditTask(user: UserWithRole, task: Task): boolean {
  if (user.role === Role.Superadmin) return true
  if (user.role === Role.Admin) return hasTaskSalonAccess(user, task)
  return false
}

export function canViewTask(user: UserWithRole, task: Task): boolean {
  return hasTaskSalonAccess(user, task)
}

export function canCompleteTask(user: UserWithRole, task: Task): boolean {
  if (user.role === Role.Superadmin) return true
  if (user.role === Role.Admin || user.role === Role.User) {
    return hasTaskSalonAccess(user, task)
  }

  return false
}

export function canDeleteTask(user: UserWithRole, task: Task): boolean {
  if (user.role === Role.Superadmin) return true
  if (user.role === Role.Admin) return hasTaskSalonAccess(user, task)
  return false
}

export function canRestoreTask(user: UserWithRole, task: Task): boolean {
  if (task.status !== TaskStatus.DELETED) return false
  if (user.role === Role.Superadmin) return true
  if (user.role === Role.Admin) return true
  return false
}
