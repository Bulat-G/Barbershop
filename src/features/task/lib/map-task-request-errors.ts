import { ApiError } from '@/shared/libs/api/api-error-types'
import type { TTaskFormRequestErrors } from '@/entities/task'

type RawErrors = Record<string, unknown>

const TASK_FIELDS_MAP: Record<string, keyof Omit<TTaskFormRequestErrors, 'form'>> = {
  salon_id: 'task.salon_id',
  title: 'task.title',
  description: 'task.description',
  priority: 'task.priority',
  status: 'task.status',
  start_at: 'task.startAt',
  end_at: 'task.endAt',
  periodicity: 'task.periodicity'
}

const toStringArray = (value: unknown): string[] => {
  if (Array.isArray(value)) return value.filter(item => typeof item === 'string')
  if (typeof value === 'string') return [value]
  return []
}

const appendMappedError = (requestErrors: TTaskFormRequestErrors, sourceField: string, fieldValue: unknown) => {
  const targetField = TASK_FIELDS_MAP[sourceField]
  if (!targetField) return

  const messages = toStringArray(fieldValue)
  if (!messages.length) return

  requestErrors[targetField] = messages
}

export const mapTaskRequestErrors = (error: unknown, fallbackMessage: string): TTaskFormRequestErrors => {
  if (!(error instanceof ApiError) || error.status !== 400) {
    return { form: [fallbackMessage] }
  }

  if (!error.errors || typeof error.errors !== 'object') {
    return { form: [fallbackMessage] }
  }

  const requestErrors: TTaskFormRequestErrors = {}
  const rawErrors = error.errors as RawErrors

  const nonFieldErrors = toStringArray(rawErrors.non_field_errors)
  if (nonFieldErrors.length) {
    requestErrors.form = nonFieldErrors
  }

  Object.entries(rawErrors).forEach(([fieldName, fieldValue]) => {
    if (fieldName === 'non_field_errors') return

    if (fieldName === 'task' && fieldValue && typeof fieldValue === 'object') {
      Object.entries(fieldValue as RawErrors).forEach(([nestedField, nestedValue]) => {
        appendMappedError(requestErrors, nestedField, nestedValue)
      })
      return
    }

    appendMappedError(requestErrors, fieldName, fieldValue)
  })

  if (!Object.keys(requestErrors).length) {
    requestErrors.form = [fallbackMessage]
  }

  return requestErrors
}
