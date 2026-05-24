import { useForm, Controller, useWatch, FormProvider, type DefaultValues, type FieldPath } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Grid, InputError } from '@mantine/core'
import { ISalon } from '@/entities/salon'
import { FormSelect, FormTextarea, FormTextInput, UncontrolledDateTimePicker } from '@/shared/ui/form-inputs'
import { useLayout } from '@/shared/libs/hooks'
import { useEffect, useMemo, useState } from 'react'
import { ApiError, createApiClient, handleGlobalError } from '@/shared/libs/api'
import { TASK_PRIORITY_OPTIONS, TASK_STATUS_LABEL } from '../model/constans'
import { TaskStatus } from '../model/types'
import { useQuery } from '@tanstack/react-query'
import style from './styles.module.scss'
import { titleTaskFormSchema } from './task-form-schema'
import { recurrenceSchema, RecurrenceField } from './rrule/recurrence-field'
import { useCurrentUserStore, type TUser } from '@/entities/user'
import { useSessionStore } from '@/entities/auth'

const api = createApiClient()

const dateFieldSchema = z.union([z.date(), z.string(), z.number()]).pipe(z.coerce.date())

export const taskFormSchema = z.object({
  task: z.object({
    salon_id: z
      .string()
      .min(1, 'Необходимо выбрать салон')
      .nullable()
      .refine(val => val !== null && val !== '', {
        message: 'Необходимо выбрать салон'
      }),
    title: titleTaskFormSchema,
    description: z.string().max(1000).optional(),
    priority: z.enum(['low', 'medium', 'high']),
    status: z.enum(['active', 'done', 'cancelled', 'overdue', 'deleted']).default('active'),
    startAt: dateFieldSchema,
    endAt: dateFieldSchema,
    periodicity: z
      .preprocess(value => {
        if (!value || typeof value !== 'object') return undefined

        const periodicityValue = (value as { periodicity?: unknown }).periodicity
        return periodicityValue ? value : undefined
      }, recurrenceSchema.optional())
      .optional()
  })
})

export type TTaskFormInput = z.input<typeof taskFormSchema>
export type TTaskFormValues = z.output<typeof taskFormSchema>
export type TTaskFormRequestErrors = Partial<
  Record<
    | 'task.salon_id'
    | 'task.title'
    | 'task.description'
    | 'task.priority'
    | 'task.status'
    | 'task.startAt'
    | 'task.endAt'
    | 'task.periodicity',
    string[]
  >
> & { form?: string[] }

interface TaskFormProps {
  defaultValues?: DefaultValues<TTaskFormInput>
  onSubmit?: (data: TTaskFormValues) => void
  onCancel?: () => void
  mode?: 'create' | 'edit' | 'view'
  isLoading?: boolean
  formId?: string
  children?: React.ReactNode
  salons?: ISalon[] | null
  salonLabel?: string | null
  isSalonReadOnly?: boolean
  task?: { status: TaskStatus }
  errors?: TTaskFormRequestErrors
}

const useTaskForm = (defaultValues?: DefaultValues<TTaskFormInput>) => {
  const taskDefaultValues = defaultValues?.task

  return useForm<TTaskFormInput>({
    resolver: zodResolver(taskFormSchema),
    defaultValues: {
      task: {
        title: '',
        salon_id: null,
        priority: 'medium',
        status: 'active',
        startAt: new Date(),
        endAt: new Date(),
        ...taskDefaultValues
      }
    },
    mode: 'onBlur'
  })
}

export const TaskForm = ({
  defaultValues,
  salons = [],
  salonLabel,
  isSalonReadOnly = false,
  onSubmit,
  formId,
  isLoading = false,
  mode = 'create',
  errors: requestErrors
}: TaskFormProps) => {
  const form = useTaskForm(defaultValues)
  const { isMobile } = useLayout()
  const {
    control,
    setError,
    formState: { errors },
    handleSubmit
  } = form
  const isViewMode = mode === 'view'
  const isDisabled = isLoading || isViewMode
  const shouldRenderSalonReadOnly = mode === 'edit' || isSalonReadOnly

  const salonOptions = (salons ?? []).reduce<Array<{ value: string; label: string }>>((acc, salon) => {
    const value = String(salon.id)

    if (!acc.some(option => option.value === value)) {
      acc.push({
        value,
        label: salon.name
      })
    }

    return acc
  }, [])

  const salonId = useWatch({ control, name: 'task.salon_id' })

  const periodicity = useWatch({ control, name: 'task.periodicity' })
  const periodicityType =
    periodicity && typeof periodicity === 'object' && 'periodicity' in periodicity ? periodicity.periodicity : undefined
  const startAt = useWatch({ control, name: 'task.startAt' })
  const normalizedStartAt = useMemo(() => {
    if (!startAt) return null
    return startAt instanceof Date ? startAt : new Date(startAt)
  }, [startAt])
  const stablePeriodicity = useMemo(() => periodicity, [JSON.stringify(periodicity)])

  const [nextOccurrenceAt, setNextOccurrenceAt] = useState<string | null>(null)
  const [isPreviewLoading, setIsPreviewLoading] = useState(false)

  useEffect(() => {
    if (!requestErrors) return

    Object.entries(requestErrors).forEach(([fieldName, message]) => {
      if (fieldName === 'form' || !Array.isArray(message) || !message[0]) return

      setError(fieldName as FieldPath<TTaskFormInput>, {
        type: 'server',
        message: message[0]
      })
    })
  }, [requestErrors, setError])

  const { data: responsiblePerson, isLoading: isResponsibleLoading } = useQuery({
    queryKey: ['task-form', 'admin_manager', salonId],
    enabled: Boolean(salonId),
    staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      const params = new URLSearchParams()
      params.set('salon_id', String(salonId))

      const res = await api.fetch(`/api/users/?${params.toString()}`)

      if (!res.ok) {
        throw new ApiError({ message: 'Ошибка загрузки ответственного лица', status: res.status })
      }

      const json = await res.json()
      const users: TUser[] = Array.isArray(json) ? json : Array.isArray(json.results) ? json.results : []

      const manager = users.find(user => user.role === 'admin_manager' && user.is_active)

      return manager?.full_name ? String(manager.full_name) : null
    }
  })

  useEffect(() => {
    if (!periodicityType || !periodicity || !normalizedStartAt || Number.isNaN(normalizedStartAt.getTime())) {
      setNextOccurrenceAt(null)
      return
    }

    const controller = new AbortController()
    const timeout = setTimeout(async () => {
      setIsPreviewLoading(true)

      try {
        const res = await api.fetch('/api/tasks/preview-next-occurrence/', {
          method: 'POST',
          body: JSON.stringify({
            start_at: normalizedStartAt.toISOString(),
            periodicity: stablePeriodicity
          }),
          signal: controller.signal
        })

        if (!res.ok) {
          setNextOccurrenceAt(null)
          handleGlobalError(new ApiError({ message: 'Ошибка загрузки даты повторения задачи', status: res.status }), {
            clearSession: () => useSessionStore.getState().clearSession(),
            deleteUser: () => useCurrentUserStore.getState().deleteUser()
          })
          return
        }

        const json = await res.json()
        setNextOccurrenceAt(json.next_occurrence_at ?? null)
      } catch {
        setNextOccurrenceAt(null)
      } finally {
        setIsPreviewLoading(false)
      }
    }, 400)

    return () => {
      controller.abort()
      clearTimeout(timeout)
    }
  }, [periodicityType, periodicity, normalizedStartAt])

  const responsiblePersonText = responsiblePerson ?? 'Не назначен'

  return (
    <FormProvider {...form}>
      <form
        id={formId}
        noValidate
        className={style.form}
        aria-busy={isLoading}
        onSubmit={!isViewMode && onSubmit ? handleSubmit(data => onSubmit(data as TTaskFormValues)) : undefined}
      >
        {requestErrors?.form && <InputError>{requestErrors.form[0]}</InputError>}

        <Grid>
          {/* Список салонов */}
          <Grid.Col span={isMobile ? 12 : 4}>
            <Controller
              control={control}
              name="task.salon_id"
              render={({ field, fieldState }) => {
                const salonValue = field.value ?? 'all_salons'
                const resolvedSalonLabel =
                  salonOptions.find(option => option.value === salonValue)?.label ?? salonLabel ?? 'Не выбран'

                if (shouldRenderSalonReadOnly) {
                  return (
                    <FormTextInput
                      type="uncontrolled"
                      label="Салон"
                      value={resolvedSalonLabel}
                      readOnly
                      error={fieldState.error?.message}
                    />
                  )
                }

                return (
                  <FormSelect
                    type="uncontrolled"
                    label="Салон"
                    withAsterisk
                    data={salonOptions}
                    value={salonValue}
                    onChange={field.onChange}
                    searchable
                    clearable={false}
                    disabled={isDisabled}
                    error={fieldState.error?.message}
                  />
                )
              }}
            />
          </Grid.Col>

          {/* Статус задачи */}
          <Grid.Col span={isMobile ? 12 : 4}>
            <Controller
              control={control}
              name="task.status"
              render={({ field }) => (
                <FormTextInput
                  type="uncontrolled"
                  label="Статус"
                  value={field.value ? TASK_STATUS_LABEL[field.value as TaskStatus] : ''}
                  readOnly
                />
              )}
            />
          </Grid.Col>

          {/* ответственное лицо */}

          {salonId && (
            <Grid.Col span={isMobile ? 12 : 4}>
              <FormTextInput
                type="uncontrolled"
                value={isResponsibleLoading ? 'Загрузка...' : responsiblePersonText}
                readOnly
                label="Ответственное лицо"
              />
            </Grid.Col>
          )}
        </Grid>

        {/* Название задачи */}
        <FormTextInput
          control={control}
          name="task.title"
          label="Название задачи"
          withAsterisk
          placeholder="Введите название задачи (10–100 символов)"
          disabled={isDisabled}
        />

        <Grid>
          {/* Дата старта startAt*/}
          <Grid.Col span={isMobile ? 12 : 6}>
            <Controller
              name="task.startAt"
              control={control}
              render={({ field, fieldState }) => (
                <UncontrolledDateTimePicker
                  value={
                    field.value instanceof Date
                      ? field.value
                      : field.value !== undefined && field.value !== null
                        ? new Date(field.value)
                        : null
                  }
                  onChange={field.onChange}
                  minDate={new Date()}
                  error={fieldState.error?.message}
                  clearable={false}
                  disabled={isDisabled}
                  label="Дата и время задачи"
                  withAsterisk
                />
              )}
            />
          </Grid.Col>

          {/* deadline */}
          <Grid.Col span={isMobile ? 12 : 6}>
            <Controller
              name="task.endAt"
              control={control}
              render={({ field, fieldState }) => (
                <UncontrolledDateTimePicker
                  value={
                    field.value instanceof Date
                      ? field.value
                      : field.value !== undefined && field.value !== null
                        ? new Date(field.value)
                        : null
                  }
                  onChange={field.onChange}
                  minDate={new Date()}
                  error={fieldState.error?.message}
                  clearable={false}
                  disabled={isDisabled}
                  label="Дата и время выполнения"
                  withAsterisk
                />
              )}
            />
          </Grid.Col>
          <Grid.Col span={isMobile ? 12 : 6}>
            <RecurrenceField disabled={isDisabled} />
            {errors.task?.periodicity && <span>{errors.task.periodicity.message as string}</span>}
          </Grid.Col>

          {/* NotificationRule */}
          <Grid.Col span={isMobile ? 12 : 6}>
            <FormTextInput
              type="uncontrolled"
              label="Следующая дата повторения"
              readOnly
              placeholder="Для расчета выберите дату и периодичность"
              value={
                isPreviewLoading
                  ? 'Расчёт...'
                  : nextOccurrenceAt
                    ? new Date(nextOccurrenceAt).toLocaleString('ru-RU', {
                        year: 'numeric',
                        month: '2-digit',
                        day: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit'
                      })
                    : 'Не задано'
              }
            />
          </Grid.Col>

          {/* Приоритет */}
          <Grid.Col span={isMobile ? 12 : 6}>
            <Controller
              control={control}
              name="task.priority"
              render={({ field }) => (
                <FormSelect
                  type="uncontrolled"
                  label="Приоритет"
                  data={TASK_PRIORITY_OPTIONS}
                  value={field.value}
                  onChange={field.onChange}
                  clearable={false}
                  disabled={isDisabled}
                />
              )}
            />
          </Grid.Col>
        </Grid>

        {/* Описание */}
        <Controller
          control={control}
          name="task.description"
          render={({ field, fieldState }) => (
            <FormTextarea
              label="Описание"
              {...field}
              error={fieldState.error?.message}
              placeholder="Подробно опишите задачу, инструкции, критерии выполнения (до 1000 символов). Можно оставить пустым, если название достаточно информативно"
              autosize
              minRows={5}
              maxRows={10}
              disabled={isDisabled}
            />
          )}
        />
      </form>
    </FormProvider>
  )
}
