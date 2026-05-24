import { TaskCard, TaskStatus, mapTaskToFormTaskValues, useTaskQuery, useUpdateTaskMutation } from '@/entities/task'
import { useSessionStore } from '@/entities/auth'
import { Role, mapRole } from '@/entities/role'
import { useSalonsQuery } from '@/entities/salon'
import { useCurrentUserStore } from '@/entities/user'
import { useLayout } from '@/shared/libs/hooks'
import { FormButton } from '@/shared/ui/form-button'
import { Loader } from '@/shared/ui/loader'
import { Flex, Text } from '@mantine/core'
import { useNavigate } from 'react-router-dom'

interface TaskViewProps {
  taskId: string
}

export function TaskView({ taskId }: TaskViewProps) {
  const taskQuery = useTaskQuery(taskId)
  const userRole = useSessionStore(s => s.user?.role)
  const currentUser = useCurrentUserStore(s => s.user)
  const normalizedRole = userRole ? mapRole(userRole) : undefined
  const hasRestrictedSalonAccess = normalizedRole === Role.Admin || normalizedRole === Role.User
  const { data: salons } = useSalonsQuery(!hasRestrictedSalonAccess)
  const updateTask = useUpdateTaskMutation()
  const navigate = useNavigate()
  const isMobile = useLayout()

  const task = taskQuery.data
  if (taskQuery.isLoading) return <Loader />
  if (taskQuery.isError)
    return (
      <Text size={isMobile ? 'md' : 'lg'} m="md">
        Ошибка загрузки задачи. Проверьте правильность введенных данных и повторите попытку.
      </Text>
    )
  if (!task)
    return (
      <Text size={isMobile ? 'md' : 'lg'} m="md">
        Задача не найдена. Проверьте правильность введенных данных.
      </Text>
    )

  const handleComplete = () => {
    if (!task) return

    updateTask.mutate({
      id: task.id.toString(),
      task: {
        ...mapTaskToFormTaskValues(task),
        status: TaskStatus.DONE
      }
    })
  }

  const handleUndoComplete = () => {
    if (!task) return

    updateTask.mutate({
      id: task.id.toString(),
      task: {
        ...mapTaskToFormTaskValues(task),
        status: TaskStatus.ACTIVE
      }
    })
  }

  const handleGoBack = () => {
    navigate(-1)
  }

  const isCurrentUserSalonTask =
    currentUser?.salon?.id !== undefined &&
    currentUser?.salon?.id !== null &&
    task.salon_id !== null &&
    String(currentUser.salon.id) === String(task.salon_id)

  const salonLabel =
    task.salon?.name ??
    salons?.find(salon => String(salon.id) === String(task.salon_id))?.name ??
    (isCurrentUserSalonTask ? (currentUser?.salon?.name ?? null) : null) ??
    (task.salon_id ? String(task.salon_id) : 'Все салоны')

  const canUndoComplete = normalizedRole === Role.Admin || normalizedRole === Role.Superadmin

  return (
    <>
      <TaskCard task={task} salonLabel={salonLabel} />
      <Flex mt={20} gap={isMobile ? 12 : 20} wrap="wrap-reverse">
        <FormButton variant="cancel" onClick={handleGoBack}>
          Назад к списку
        </FormButton>
        {(task.status === TaskStatus.ACTIVE || task.status === TaskStatus.OVERDUE) && (
          <FormButton variant="filled" onClick={handleComplete} loading={updateTask.isPending}>
            Отметить как выполненное
          </FormButton>
        )}
        {task.status === TaskStatus.DONE && canUndoComplete && (
          <FormButton variant="filled" onClick={handleUndoComplete} loading={updateTask.isPending}>
            Отменить выполнение
          </FormButton>
        )}
      </Flex>
    </>
  )
}
