import { ISalon } from '@/entities/salon'
import { TUser } from '@/entities/user/model/types'
import { Recurrence } from '../ui/rrule/recurrence-field'

export enum TaskStatus {
  ACTIVE = 'active', // активна
  DONE = 'done', // выполнена
  CANCELLED = 'cancelled', // отменена
  OVERDUE = 'overdue', // просрочена
  DELETED = 'deleted' // удалена
}

export enum TaskPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high'
}

export interface Task {
  id: string
  salon_id: number | null
  salon?: Pick<ISalon, 'id' | 'name'> | null
  title: string
  description?: string
  responsible_person: Pick<TUser, 'id' | 'full_name'> | null
  start_at: string | null
  end_at: string | null
  completed_at: string | null
  recurrence_rule?: Recurrence | null
  status: TaskStatus
  priority?: TaskPriority
  overdue: boolean
  created_at: string
  updated_at: string
}

export interface TaskFilters {
  salon_id?: string | string[]
  status?: TaskStatus[]
  responsible_ids?: string[]
  start_from?: string
  start_to?: string
  q?: string
}

export interface TaskListDto {
  id: string
  salon_id?: ISalon['id'] | null
  salon?: Pick<ISalon, 'id' | 'name'> | null
  title: string
  status: TaskStatus
  priority?: TaskPriority
  start_at?: string
  end_at?: string
  responsible_person?: string | null
}
