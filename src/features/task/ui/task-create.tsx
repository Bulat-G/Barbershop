import { TaskForm, type TTaskFormValues, useCreateTaskMutation } from '@/entities/task'
import { Flex, Text } from '@mantine/core'
import { ISalon } from '@/entities/salon'
import { useLayout } from '@/shared/libs/hooks'
import { FormButton } from '@/shared/ui/form-button'
import { useState } from 'react'
import { mapTaskRequestErrors } from '../lib/map-task-request-errors'
import type { TTaskFormRequestErrors } from '@/entities/task'

interface TaskCreateProps {
  salons?: ISalon[] | null
  salonLabel?: string | null
  defaultSalonId?: string | null
  isSalonReadOnly?: boolean
  onSuccess?: () => void
  onCancel?: () => void
}

export function TaskCreate({
  salons = [],
  salonLabel,
  defaultSalonId,
  isSalonReadOnly = false,
  onSuccess,
  onCancel
}: TaskCreateProps) {
  const createTask = useCreateTaskMutation()
  const { isMobile } = useLayout()
  const [requestErrors, setRequestErrors] = useState<TTaskFormRequestErrors>()
  const formId = 'task-create-form'

  const handleSubmit = (values: TTaskFormValues) => {
    if (createTask.isPending) return
    setRequestErrors(undefined)

    const normalizedValues: TTaskFormValues = {
      task: {
        ...values.task,
        salon_id: values.task.salon_id === 'all_salons' ? null : values.task.salon_id
      }
    }

    createTask.mutate(normalizedValues, {
      onSuccess,
      onError: error => {
        setRequestErrors(mapTaskRequestErrors(error, 'Ошибка при создании задачи, попробуйте позже'))
      }
    })
  }

  return (
    <>
      <TaskForm
        mode="create"
        formId={formId}
        salons={salons}
        salonLabel={salonLabel}
        isSalonReadOnly={isSalonReadOnly}
        defaultValues={defaultSalonId ? { task: { salon_id: defaultSalonId } } : undefined}
        onSubmit={handleSubmit}
        isLoading={createTask.isPending}
        errors={requestErrors}
      />
      <Flex mt={20} gap={isMobile ? 12 : 20} style={{ flexWrap: 'wrap-reverse' }}>
        {onCancel && (
          <FormButton variant="cancel" onClick={onCancel}>
            Отмена
          </FormButton>
        )}

        <FormButton
          variant="submit"
          type="submit"
          form={formId}
          loading={createTask.isPending}
          disabled={createTask.isPending}
        >
          Создать
        </FormButton>
      </Flex>
      {createTask.isError && !requestErrors?.form && (
        <Text c="red" mt="sm">
          {createTask.error instanceof Error ? createTask.error.message : 'Ошибка при создании задачи'}
        </Text>
      )}
    </>
  )
}
