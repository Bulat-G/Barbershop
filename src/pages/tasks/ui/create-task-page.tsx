import { useNavigate } from 'react-router-dom'
import { TaskCreate } from '@/features/task'
import { useSalonsQuery } from '@/entities/salon'
import { useCurrentUserStore } from '@/entities/user'
import { useSessionStore } from '@/entities/auth'
import { mapRole, Role } from '@/entities/role'
import { PageContainer } from '@/shared/ui/page-container'

const CreateTaskPage: React.FC = () => {
  const navigate = useNavigate()
  const currentUser = useCurrentUserStore(state => state.user)
  const sessionRole = useSessionStore(state => state.user?.role)
  const normalizedRole = mapRole(sessionRole ?? currentUser?.role ?? Role.User)
  const hasRestrictedSalonAccess = normalizedRole === Role.Admin || normalizedRole === Role.User
  const { data: salons } = useSalonsQuery(!hasRestrictedSalonAccess)

  const handleSuccess = () => {
    navigate('/tasks')
  }

  const handleCancel = () => {
    navigate(-1)
  }

  return (
    <PageContainer>
      <TaskCreate
        salons={salons}
        salonLabel={hasRestrictedSalonAccess ? (currentUser?.salon?.name ?? null) : null}
        defaultSalonId={
          hasRestrictedSalonAccess ? (currentUser?.salon?.id ? String(currentUser.salon.id) : null) : null
        }
        isSalonReadOnly={hasRestrictedSalonAccess}
        onSuccess={handleSuccess}
        onCancel={handleCancel}
      />
    </PageContainer>
  )
}

export default CreateTaskPage
