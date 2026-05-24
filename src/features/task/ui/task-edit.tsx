import {
  type TTaskFormRequestErrors,
  type TTaskFormValues,
  mapTaskToFormTaskValues,
  useTaskQuery,
  useUpdateTaskMutation,
  useRestoreTaskMutation,
  TaskStatus
} from '@/entities/task'
import { TaskForm } from '@/entities/task'
import { useSalonsQuery } from '@/entities/salon'
import { SimpleGrid, Text } from '@mantine/core'
import { useSessionStore } from '@/entities/auth'
import { mapRole, Role } from '@/entities/role'
import { canDeleteTask, canEditTask, canRestoreTask } from '@/entities/task/model/permissions'
import { ConfirmModal } from '@shared/ui/confirm-modal'
import { useLayout } from '@/shared/libs/hooks'
import { FormButton } from '@/shared/ui/form-button'
import { useState } from 'react'
import { mapTaskRequestErrors } from '../lib/map-task-request-errors'
import { Loader } from '@/shared/ui/loader'
import { useNavigate } from 'react-router-dom'
import { useCurrentUserStore } from '@/entities/user'

interface TaskEditProps {
  taskId: string
  onSuccess?: () => void
  onCancel?: () => void
}

export function TaskEdit({ taskId, onSuccess, onCancel }: TaskEditProps) {
  const sessionUser = useSessionStore(s => s.user)
  const currentUser = useCurrentUserStore(s => s.user)
  const user = sessionUser
    ? {
        ...currentUser,
        ...sessionUser,
        salon: sessionUser.salon ?? currentUser?.salon
      }
    : currentUser
  const formId = `task-edit-form-${taskId}`
  const taskQuery = useTaskQuery(taskId)
  const normalizedSessionRole = user?.role ? mapRole(user.role) : undefined
  const hasRestrictedSalonAccess = normalizedSessionRole === Role.Admin || normalizedSessionRole === Role.User
  const { data: salons } = useSalonsQuery(!hasRestrictedSalonAccess)
  const updateTask = useUpdateTaskMutation()
  const restoreTask = useRestoreTaskMutation()
  const { isMobile } = useLayout()
  const [requestErrors, setRequestErrors] = useState<TTaskFormRequestErrors>()
  const navigate = useNavigate()
  const handleGoBack = () => {
    navigate(-1)
  }

  if (taskQuery.isLoading) return <Loader />

  if (taskQuery.isError)
    return (
      <Text size={isMobile ? 'md' : 'lg'} m="md">
        Ошибка загрузки задачи. Проверьте правильность введенных данных и повторите попытку.
      </Text>
    )

  const task = taskQuery.data

  const normalizedUser = user ? { ...user, role: mapRole(user.role) } : null

  const canEdit = normalizedUser && task ? canEditTask(normalizedUser, task) : false
  const canDelete = normalizedUser && task ? canDeleteTask(normalizedUser, task) : false
  const canRestore = normalizedUser && task ? canRestoreTask(normalizedUser, task) : false

  if (!canEdit) {
    return (
      <Text size={isMobile ? 'md' : 'lg'} m="md">
        Нет прав для редактирования задачи
      </Text>
    )
  }

  const handleSubmit = (values: TTaskFormValues) => {
    if (!canEdit) return
    setRequestErrors(undefined)
    updateTask.mutate(
      { id: taskId, ...values },
      {
        onSuccess,
        onError: error => {
          setRequestErrors(mapTaskRequestErrors(error, 'Ошибка при обновлении задачи, попробуйте позже'))
        }
      }
    )
  }

  const handleDelete = () => {
    if (!canDelete || !task) return

    ConfirmModal({
      title: 'Удаление задачи',
      description: 'Вы уверены, что хотите удалить эту задачу?',
      isLoading: updateTask.isPending,
      onConfirm: () =>
        updateTask.mutate({
          id: taskId,
          task: {
            ...mapTaskToFormTaskValues(task),
            status: TaskStatus.DELETED
          }
        }),
      isMobile: isMobile
    })
  }

  const handleRestore = () => {
    if (!canRestore) return

    ConfirmModal({
      title: 'Восстановление задачи',
      description: 'Вы уверены, что хотите восстановить эту задачу?',
      isLoading: restoreTask.isPending,
      onConfirm: () => restoreTask.mutate(taskId),
      isMobile: isMobile
    })
  }

  const handleCancelTask = () => {
    if (!canEdit || !task) return
    const frozenAt = new Date()

    ConfirmModal({
      title: 'Отмена задачи',
      description: 'Вы уверены, что хотите отменить эту задачу?',
      isLoading: updateTask.isPending,
      onConfirm: () =>
        updateTask.mutate({
          id: taskId,
          task: {
            ...mapTaskToFormTaskValues(task),
            status: TaskStatus.CANCELLED,
            startAt: frozenAt,
            endAt: frozenAt,
            periodicity: undefined
          }
        }),
      isMobile: isMobile
    })
  }

  const isDeleted = task?.status === TaskStatus.DELETED
  const isCancelled = task?.status === TaskStatus.CANCELLED

  const defaultValues = task ? { task: mapTaskToFormTaskValues(task) } : undefined
  const isCurrentUserSalonTask =
    currentUser?.salon?.id !== undefined &&
    currentUser?.salon?.id !== null &&
    task?.salon_id !== null &&
    task?.salon_id !== undefined &&
    String(currentUser.salon.id) === String(task.salon_id)
  const resolvedSalonLabel =
    task?.salon?.name ??
    salons?.find(salon => String(salon.id) === String(task?.salon_id))?.name ??
    (isCurrentUserSalonTask ? (currentUser?.salon?.name ?? null) : null)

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

  return (
    <>
      <TaskForm
        mode="edit"
        salons={salons}
        salonLabel={resolvedSalonLabel}
        defaultValues={defaultValues}
        onSubmit={handleSubmit}
        isLoading={updateTask.isPending}
        formId={formId}
        errors={requestErrors}
      />

      <SimpleGrid cols={2} mt="md" spacing="md">
        {!isDeleted && (
          <FormButton variant="delete" onClick={handleDelete} disabled={!canDelete} loading={updateTask.isPending}>
            Удалить задачу
          </FormButton>
        )}

        {!isDeleted && !isCancelled && (
          <FormButton variant="cancelled" onClick={handleCancelTask} disabled={!canEdit} loading={updateTask.isPending}>
            Отменить задачу
          </FormButton>
        )}

        {isDeleted && (
          <FormButton variant="restore" onClick={handleRestore} disabled={!canRestore} loading={restoreTask.isPending}>
            Восстановить задачу
          </FormButton>
        )}

        {onCancel && (
          <FormButton variant="cancel" onClick={onCancel}>
            Отмена изменения
          </FormButton>
        )}

        <FormButton type="submit" variant="submit" form={formId} loading={updateTask.isPending} disabled={!canEdit}>
          Сохранить изменения
        </FormButton>

        <FormButton variant="back" onClick={handleGoBack}>
          Назад к списку
        </FormButton>

        {(task?.status === TaskStatus.ACTIVE || task?.status === TaskStatus.OVERDUE) && (
          <FormButton variant="filled" onClick={handleComplete} loading={updateTask.isPending}>
            Выполнено
          </FormButton>
        )}

        {task?.status === TaskStatus.DONE && (
          <FormButton variant="filled" onClick={handleUndoComplete} loading={updateTask.isPending}>
            Отменить выполнение
          </FormButton>
        )}
      </SimpleGrid>
    </>
  )
}
