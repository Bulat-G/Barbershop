import { useSearchParams } from 'react-router-dom'
import type { TaskFilters, TaskStatus } from '@/entities/task'

const parseArray = (value: string | null): string[] | undefined =>
  value ? value.split(',').filter(Boolean) : undefined

export const useTaskFilters = () => {
  const [params, setParams] = useSearchParams()

  const filters: TaskFilters = {
    salon_id: parseArray(params.get('salon_id') ?? params.get('salon_id')),
    status: parseArray(params.get('status') ?? params.get('status')) as TaskStatus[] | undefined,
    responsible_ids: parseArray(params.get('responsible_ids') ?? params.get('responsible_ids')),
    start_from: params.get('start_from') ?? params.get('start_from') ?? undefined,
    start_to: params.get('start_to') ?? params.get('start_to') ?? undefined,
    q: params.get('q') ?? params.get('q') ?? undefined
  }

  const setFilter = <K extends keyof TaskFilters>(key: K, value?: TaskFilters[K]) => {
    const next = new URLSearchParams(params)

    if (value === undefined || value === '' || (Array.isArray(value) && value.length === 0)) {
      next.delete(key)
    } else if (Array.isArray(value)) {
      next.set(key, value.join(','))
    } else {
      next.set(key, String(value))
    }

    setParams(next, { replace: true })
  }

  const resetFilters = () => setParams({})

  return {
    filters,
    setFilter,
    resetFilters
  }
}
