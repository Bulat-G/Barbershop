import { useNavigate, useParams } from 'react-router-dom'
import { useTaskQuery } from '@/entities/task'
import { TaskView } from '@/features/task/ui/task-view'
import { TaskEdit } from '@/features/task'
import { useSessionStore } from '@/entities/auth'
import { mapRole } from '@/entities/role'
import { canEditTask } from '@/entities/task/model/permissions'
import { PageContainer } from '@/shared/ui/page-container'
import { useCurrentUserStore } from '@/entities/user'

const ViewTaskPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const sessionUser = useSessionStore(s => s.user)
  const currentUser = useCurrentUserStore(s => s.user)
  const user = sessionUser ?? currentUser
  const { data: task } = useTaskQuery(id || '')

  if (!id)
    return (
      <PageContainer>
        <div>Задача не найдена</div>
      </PageContainer>
    )

  const normalizedUser = user ? { ...user, role: mapRole(user.role) } : null
  const isEditable = normalizedUser && task ? canEditTask(normalizedUser, task) : false

  const handleCancel = () => {
    navigate(-1)
  }

  return (
    <PageContainer>
      {isEditable ? <TaskEdit taskId={id} onCancel={handleCancel} /> : <TaskView taskId={id} />}
    </PageContainer>
  )
}

export default ViewTaskPage
