import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { ApiError, createApiClient } from '@/shared/libs/api'
import type { ApiErrorPayload } from '@/shared/libs/api/api-error-types'
import type { TTaskFormValues } from '../ui/task-form'
import { Task, TaskPriority, TaskStatus } from '../model/types'

const api = createApiClient()

const throwTaskApiError = async (res: Response, fallbackMessage: string): Promise<never> => {
  const isJson = res.headers.get('content-type')?.includes('application/json')

  let data: unknown = null
  if (res.status !== 204) {
    try {
      data = isJson ? await res.json() : await res.text()
    } catch {
      data = null
    }
  }

  const errorPayload = data && typeof data === 'object' ? (data as ApiErrorPayload) : null

  throw new ApiError({
    message: errorPayload?.message ?? (typeof data === 'string' && data ? data : fallbackMessage),
    status: res.status,
    code: errorPayload?.code,
    errors: errorPayload ?? (data && typeof data === 'object' ? data : undefined)
  })
}

type TaskApiResponse = {
  id: string | number
  salon_id: string | number | null
  salon?: string | number | { id: string | number; name?: string | null } | null
  title: string
  description?: string
  responsible_person?:
    | {
        id: string | number
        full_name: string
      }
    | string
    | null
  start_at?: string | null
  end_at?: string | null
  completed_at?: string | null
  periodicity?: TTaskFormValues['task']['periodicity'] | null
  recurrence_rule?: TTaskFormValues['task']['periodicity'] | null
  status: TTaskFormValues['task']['status']
  priority?: TTaskFormValues['task']['priority']
  overdue?: boolean
  created_at?: string
  updated_at?: string
  next_occurrence_at?: string | null
}

const extractTaskPayload = (data: unknown): TaskApiResponse => {
  if (data && typeof data === 'object' && 'task' in data) {
    return (data as { task: TaskApiResponse }).task
  }

  return data as TaskApiResponse
}

const mapApiTaskToUi = (task: TaskApiResponse): Task => {
  const salonObject = task.salon && typeof task.salon === 'object' && 'id' in task.salon ? task.salon : null
  const salonFromObject = salonObject ? salonObject.id : task.salon

  const salonNameFromObject =
    salonObject && typeof salonObject.name === 'string' && salonObject.name.trim().length > 0 ? salonObject.name : null

  const salonNameFromPrimitive =
    typeof task.salon === 'string' && task.salon.trim().length > 0 && !Number.isFinite(Number(task.salon))
      ? task.salon
      : null

  const salonName = salonNameFromObject ?? salonNameFromPrimitive

  const normalizedSalonId = task.salon_id ?? salonFromObject ?? null

  const salonIdNumber =
    normalizedSalonId !== null && normalizedSalonId !== undefined && Number.isFinite(Number(normalizedSalonId))
      ? Number(normalizedSalonId)
      : null

  const responsiblePerson =
    typeof task.responsible_person === 'string'
      ? task.responsible_person.trim()
        ? { id: '', full_name: task.responsible_person.trim() }
        : null
      : (task.responsible_person ?? null)

  return {
    id: String(task.id),
    salon_id: salonIdNumber,
    salon: salonIdNumber !== null && salonName ? { id: String(salonIdNumber), name: salonName } : null,
    title: task.title,
    description: task.description ?? '',
    responsible_person: responsiblePerson,
    start_at: task.start_at ?? null,
    end_at: task.end_at ?? null,
    completed_at: task.completed_at ?? null,
    recurrence_rule: task.periodicity ?? task.recurrence_rule ?? null,
    status: task.status as TaskStatus,
    priority: (task.priority ?? 'medium') as TaskPriority,
    overdue: task.overdue ?? false,
    created_at: task.created_at ?? '',
    updated_at: task.updated_at ?? ''
  }
}

const mapFormToApiPayload = (values: TTaskFormValues) => {
  const task = values.task
  const rawSalon = task.salon_id
  const normalizedSalon = typeof rawSalon === 'string' ? rawSalon.trim() : rawSalon

  return {
    salon_id: normalizedSalon && normalizedSalon !== 'all_salons' ? String(normalizedSalon) : null,
    title: task.title,
    description: task.description,
    priority: task.priority,
    status: task.status,
    start_at: task.startAt.toISOString(),
    end_at: task.endAt.toISOString(),
    periodicity: task.periodicity ?? null
  }
}

// Получение одной задачи
export const useTaskQuery = (taskId: string) =>
  useQuery({
    queryKey: ['task', taskId],
    queryFn: async () => {
      const res = await api.fetch(`/api/tasks/${taskId}/`)
      if (!res.ok) await throwTaskApiError(res, 'Ошибка загрузки задачи')
      const json = await res.json()
      const task = extractTaskPayload(json)

      return mapApiTaskToUi(task)
    },
    enabled: !!taskId
  })

// Создание задачи
export const useCreateTaskMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (values: TTaskFormValues) => {
      const payload = mapFormToApiPayload(values)
      const res = await api.fetch('/api/tasks/', {
        method: 'POST',
        body: JSON.stringify(payload)
      })
      if (!res.ok) await throwTaskApiError(res, 'Ошибка при создании задачи')

      const json = await res.json()
      const task = extractTaskPayload(json)

      return mapApiTaskToUi(task)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
    }
  })
}

// Обновление задачи
export const useUpdateTaskMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, ...values }: { id: string } & TTaskFormValues) => {
      const payload = mapFormToApiPayload(values)

      const res = await api.fetch(`/api/tasks/${id}/`, {
        method: 'PATCH',
        body: JSON.stringify(payload)
      })
      if (!res.ok) await throwTaskApiError(res, 'Ошибка при обновлении задачи')

      const json = await res.json()
      const task = extractTaskPayload(json)

      return mapApiTaskToUi(task)
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
      queryClient.invalidateQueries({ queryKey: ['task'] })
    }
  })
}

// полное Удаление задачи - пока нигде не применяется, так как в ТЗ указано только удаление через смену статуса на DELETED
export const useDeleteTaskMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await api.fetch(`/api/tasks/${id}/`, {
        method: 'DELETE'
      })
      if (!res.ok) await throwTaskApiError(res, 'Ошибка при удалении задачи')
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
    }
  })
}

// Отметить задачу как выполненную
export const useCompleteTaskMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await api.fetch(`/api/tasks/${id}/complete/`, {
        method: 'POST'
      })
      if (!res.ok) await throwTaskApiError(res, 'Ошибка при выполнении задачи')
      return res.json()
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
      queryClient.invalidateQueries({ queryKey: ['task', id] })
    }
  })
}

// Восстановление задачи (смена статуса с DELETED на ACTIVE)
export const useRestoreTaskMutation = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await api.fetch(`/api/tasks/${id}/restore/`, {
        method: 'POST'
      })
      if (!res.ok) await throwTaskApiError(res, 'Ошибка при восстановлении задачи')
      return res.json()
    },
    onSuccess: (_, id) => {
      queryClient.invalidateQueries({ queryKey: ['tasks'] })
      queryClient.invalidateQueries({ queryKey: ['task', id] })
    }
  })
}
