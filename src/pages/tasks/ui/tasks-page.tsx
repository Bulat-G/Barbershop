import { TasksList } from '@/features/task/ui/tasks-list'
import { useNavigate } from 'react-router-dom'
import { useSessionStore } from '@/entities/auth'
import { hasAccess, mapRole, Permission, Role } from '@/entities/role'
import { IconButton } from '@/shared/ui/icon-button/icon-button'
import { useUpdateTaskMutation } from '@/entities/task/api/task-queries'
import { TaskStatus } from '@/entities/task/model/types'
import { TaskListDto } from '@/entities/task/model/types'
import { PageContainer } from '@/shared/ui/page-container'
import { useCurrentUserStore } from '@/entities/user'

const TasksPage: React.FC = () => {
  const navigate = useNavigate()
  const updateTaskMutation = useUpdateTaskMutation()
  const sessionRole = useSessionStore(s => s.user?.role)
  const currentUserRole = useCurrentUserStore(s => s.user?.role)
  const userRole = sessionRole ?? currentUserRole
  const normalizedRole = userRole ? mapRole(userRole) : undefined
  const isSuperAdmin = normalizedRole === Role.Superadmin
  const hasEditAccess = normalizedRole
    ? isSuperAdmin ||
      hasAccess(normalizedRole, Permission.EntityTaskEdit) ||
      hasAccess(normalizedRole, Permission.PageTaskEdit)
    : false
  const hasDeleteAccess = normalizedRole
    ? isSuperAdmin || hasAccess(normalizedRole, Permission.EntityTaskDelete)
    : false

  const editButton = (task: TaskListDto) => {
    return (
      <IconButton
        variant="edit"
        title="Редактировать"
        aria-label="Редактировать"
        disabled={!hasEditAccess}
        onClick={() => navigate(`/tasks/${task.id}/edit`)}
      />
    )
  }

  const deleteButton = (task: TaskListDto) => {
    return (
      <IconButton
        variant="delete"
        disabled={!hasDeleteAccess}
        onClick={() =>
          updateTaskMutation.mutate({
            id: task.id.toString(),
            task: {
              salon_id: task.salon_id ? task.salon_id.toString() : task.salon?.id ? task.salon.id.toString() : null,
              title: task.title,
              status: TaskStatus.DELETED,
              priority: task.priority || 'medium',
              startAt: new Date(task.start_at || new Date()),
              endAt: new Date(task.end_at || new Date())
            }
          })
        }
      />
    )
  }

  return (
    <PageContainer>
      <TasksList editButton={editButton} deleteButton={deleteButton} />
    </PageContainer>
  )
}

export default TasksPage
