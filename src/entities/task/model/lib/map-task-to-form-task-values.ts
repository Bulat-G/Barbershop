import { type TTaskFormValues } from '../../ui/task-form'
import { Task, TaskPriority, TaskStatus } from '../types'

export function mapTaskToFormTaskValues(task: Task): TTaskFormValues['task'] {
  const priority: TTaskFormValues['task']['priority'] =
    task.priority === TaskPriority.LOW || task.priority === TaskPriority.HIGH || task.priority === TaskPriority.MEDIUM
      ? task.priority
      : TaskPriority.MEDIUM

  const status: TTaskFormValues['task']['status'] =
    task.status === TaskStatus.ACTIVE ||
    task.status === TaskStatus.DONE ||
    task.status === TaskStatus.CANCELLED ||
    task.status === TaskStatus.OVERDUE ||
    task.status === TaskStatus.DELETED
      ? task.status
      : TaskStatus.ACTIVE

  return {
    salon_id: task.salon_id !== null ? String(task.salon_id) : null,
    title: task.title,
    description: task.description,
    priority,
    status,
    startAt: task.start_at ? new Date(task.start_at) : new Date(),
    endAt: task.end_at ? new Date(task.end_at) : new Date(),
    periodicity: task.recurrence_rule ?? undefined
  }
}
