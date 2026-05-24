import { TaskPriority, TaskStatus } from './types'

export const TASK_STATUS_LABEL: Record<TaskStatus, string> = {
  [TaskStatus.ACTIVE]: 'Активна',
  [TaskStatus.DONE]: 'Выполнена',
  [TaskStatus.CANCELLED]: 'Отменена',
  [TaskStatus.OVERDUE]: 'Просрочена',
  [TaskStatus.DELETED]: 'Удалена'
}

export const TASK_PRIORITY_LABEL: Record<TaskPriority, string> = {
  [TaskPriority.LOW]: 'Низкий',
  [TaskPriority.MEDIUM]: 'Средний',
  [TaskPriority.HIGH]: 'Высокий'
}

export const TASK_PRIORITY_OPTIONS = Object.entries(TASK_PRIORITY_LABEL).map(([value, label]) => ({ value, label }))
