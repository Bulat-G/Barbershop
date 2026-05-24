import { Task } from '@/entities/task'

const STATUS_ORDER: Record<Task['status'], number> = {
  active: 0,
  overdue: 1,
  done: 2,
  cancelled: 3,
  deleted: 4
}

export const sortTasks = (tasks: Task[]): Task[] => {
  return [...tasks].sort((a, b) => {
    // 1. по статусу
    const statusDiff = STATUS_ORDER[a.status] - STATUS_ORDER[b.status]

    if (statusDiff !== 0) return statusDiff

    // 2. по dueDate (если есть)
    const aDue = a.start_at ? new Date(a.start_at).getTime() : Infinity
    const bDue = b.start_at ? new Date(b.start_at).getTime() : Infinity

    if (aDue !== bDue) return aDue - bDue

    // 3. по createdAt (новые выше)
    return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
  })
}
