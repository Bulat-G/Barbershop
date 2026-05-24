import { useParams, useNavigate } from 'react-router-dom'
import { TaskEdit } from '@/features/task'
import { PageContainer } from '@/shared/ui/page-container'

const EditTaskPage: React.FC = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()

  const handleSuccess = () => {
    navigate(`/tasks/${id}`)
  }

  const handleCancel = () => {
    navigate(-1)
  }

  if (!id)
    return (
      <PageContainer>
        <div>Задача не найдена</div>
      </PageContainer>
    )

  return (
    <PageContainer>
      <TaskEdit taskId={id} onSuccess={handleSuccess} onCancel={handleCancel} />
    </PageContainer>
  )
}

export default EditTaskPage
