import { TaskStatus, TaskFilters, TaskListDto } from '@/entities/task'
import { TASK_STATUS_LABEL } from '@/entities/task/model/constans'
import { TaskListItem } from '@/entities/task/ui/task-list-item'
import { Stack, Alert, Group, Text } from '@mantine/core'
import { createApiClient, ApiError } from '@/shared/libs/api'
import { routes } from '@/shared/configs/routs'
import { useInfiniteQuery } from '@tanstack/react-query'
import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTaskFilters } from '../lib/use-task-filters'
import { TUser } from '@/entities/user/model/types'
import style from './styles.module.scss'
import { ReactNode } from 'react'
import { useQuery } from '@tanstack/react-query'
import { PageFiltersContainer } from '@/shared/ui/page-filters-container'
import { PageSubheading } from '@/shared/ui/page-subheading'
import { PageDatePicker, PageFilterMultiselect, PageSearchInput } from '@/shared/ui/page-filter-inputs'
import { useLayout } from '@/shared/libs/hooks'
import { Loader } from '@/shared/ui/loader'
import { useSalonsQuery } from '@/entities/salon'
import { useCurrentUserStore } from '@/entities/user'
import { mapRole, Role } from '@/entities/role'
import { useSessionStore } from '@/entities/auth'

type TTasksList = {
  deleteButton: (task: TaskListDto) => ReactNode
  editButton: (task: TaskListDto) => ReactNode
  restoreButton?: (task: TaskListDto) => ReactNode
}

const api = createApiClient()

const TASKS_LIMIT = 20
const HEAVY_QUERY_LIMIT_DAYS = 90

const formatDate = (isoString: string | null | undefined) => {
  if (!isoString) return ''
  const date = new Date(isoString)
  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(date)
}

const useTasksQuery = (filters: TaskFilters, enabled = true, users?: TUser[]) => {
  return useInfiniteQuery({
    queryKey: ['tasks', filters],
    enabled,
    staleTime: 5 * 60 * 1000,
    initialPageParam: undefined as string | undefined,

    queryFn: async ({ pageParam }) => {
      const params = new URLSearchParams()

      if (filters.status?.length) {
        filters.status.forEach(status => params.append('status', status))
      }

      const salonIds = Array.isArray(filters.salon_id) ? filters.salon_id : filters.salon_id ? [filters.salon_id] : []

      if (salonIds.length) {
        salonIds.forEach(salonId => params.append('salon_id', salonId))
      }

      if (filters.responsible_ids?.length) {
        filters.responsible_ids.forEach(id => {
          const matchedUser = users?.find(user => String(user.id) === String(id))
          const fullName = matchedUser?.full_name?.trim()

          if (fullName) {
            params.append('responsible_person', fullName)
          }
        })
      }

      if (filters.start_from) params.set('start_from', filters.start_from)
      if (filters.start_to) params.set('start_to', filters.start_to)
      if (filters.q) params.set('search', filters.q)

      if (pageParam) {
        params.set('cursor', pageParam)
      }
      params.set('limit', String(TASKS_LIMIT))

      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), 30_000)

      try {
        const res = await api.fetch(`/api/tasks/?${params.toString()}`, {
          signal: controller.signal
        })

        if (!res.ok) {
          throw new ApiError({ message: 'Ошибка загрузки задач', status: res.status })
        }

        const json = await res.json()

        return {
          items: json.results ?? [],
          next_cursor: json.next ?? undefined,
          has_more: !!json.next
        }
      } catch (err: unknown) {
        if (err instanceof Error && err.name === 'AbortError') {
          throw new Error('Время выполнения запроса превышено, уточните фильтры')
        }
        if (err instanceof TypeError) {
          throw new ApiError({ message: 'Ошибка загрузки задач', isNetworkError: true })
        }
        throw err
      } finally {
        clearTimeout(timeout)
      }
    },

    getNextPageParam: lastPage => (lastPage.has_more ? lastPage.next_cursor : undefined)
  })
}

const useSalonAdminsQuery = (enabled = true) => {
  return useQuery<TUser[]>({
    queryKey: ['users'],
    enabled,
    staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      const params = new URLSearchParams()

      params.set('roles', 'admin_manager')
      params.set('is_active', 'true')

      const res = await api.fetch(`/api/users/?${params.toString()}`)

      if (!res.ok) {
        throw new ApiError({ message: 'Ошибка загрузки руководителей', status: res.status })
      }

      const json = await res.json()
      return json.results ?? []
    }
  })
}

export const TasksList: React.FC<TTasksList> = ({ deleteButton, editButton, restoreButton }: TTasksList) => {
  const { filters, setFilter } = useTaskFilters()
  const navigate = useNavigate()
  const sentinelRef = useRef<HTMLDivElement | null>(null)
  const { isMobile } = useLayout()
  const currentUser = useCurrentUserStore(s => s.user)
  const sessionRole = useSessionStore(s => s.user?.role)

  const normalizedRole = mapRole(sessionRole ?? currentUser?.role ?? Role.User)
  const hasRestrictedSalonAccess = normalizedRole === Role.Admin || normalizedRole === Role.User
  const isUserRole = normalizedRole === Role.User

  const selectedSalonIds = Array.isArray(filters.salon_id)
    ? filters.salon_id
    : filters.salon_id
      ? [filters.salon_id]
      : []
  const selectedStatuses = filters.status ?? []
  const defaultStatuses: TaskStatus[] = [TaskStatus.ACTIVE]
  const effectiveStatuses = selectedStatuses.length > 0 ? selectedStatuses : defaultStatuses
  const selectedResponsibleIds = Array.isArray(filters.responsible_ids)
    ? filters.responsible_ids
    : filters.responsible_ids
      ? [filters.responsible_ids]
      : []
  const ownSalonId = currentUser?.salon?.id ? String(currentUser.salon.id) : undefined
  const effectiveSalonIds = hasRestrictedSalonAccess && ownSalonId ? [ownSalonId] : selectedSalonIds
  const effectiveResponsibleIds = hasRestrictedSalonAccess ? [] : selectedResponsibleIds
  const canLoadRestrictedData = !hasRestrictedSalonAccess || Boolean(ownSalonId)
  const requestFilters: TaskFilters = {
    ...filters,
    salon_id: effectiveSalonIds.length ? effectiveSalonIds : undefined,
    responsible_ids: effectiveResponsibleIds.length ? effectiveResponsibleIds : undefined,
    status: effectiveStatuses
  }

  const { data: users } = useSalonAdminsQuery(!hasRestrictedSalonAccess)

  const isHeavyQuery =
    effectiveSalonIds.length === 0 &&
    selectedStatuses.length === 0 &&
    filters.start_from &&
    filters.start_to &&
    (new Date(filters.start_to).getTime() - new Date(filters.start_from).getTime()) / (1000 * 60 * 60 * 24) >
      HEAVY_QUERY_LIMIT_DAYS

  const { data, hasNextPage, isFetchingNextPage, isLoading, isError } = useTasksQuery(
    requestFilters,
    !isHeavyQuery && canLoadRestrictedData,
    users
  )

  const tasks = (data?.pages.flatMap(page => page?.items ?? []) ?? []).sort((left: TaskListDto, right: TaskListDto) => {
    const leftDeleted = left.status === TaskStatus.DELETED
    const rightDeleted = right.status === TaskStatus.DELETED

    if (leftDeleted === rightDeleted) return 0
    return leftDeleted ? 1 : -1
  })

  const statusOptions = Object.entries(TASK_STATUS_LABEL).map(([key, label]) => ({
    value: key as TaskStatus,
    label
  }))

  const [searchValue, setSearchValue] = useState(filters.q ?? '')

  const { data: salons, isLoading: salonsLoading } = useSalonsQuery(!hasRestrictedSalonAccess)

  const salonOptions =
    hasRestrictedSalonAccess && currentUser?.salon
      ? [
          {
            value: String(currentUser.salon.id),
            label: currentUser.salon.name
          }
        ]
      : (salons?.map(s => ({
          value: String(s.id),
          label: s.name
        })) ?? [])

  const recurringOptions =
    hasRestrictedSalonAccess && currentUser?.id && currentUser?.full_name
      ? [
          {
            value: String(currentUser.id),
            label: currentUser.full_name
          }
        ]
      : (users?.map(u => ({
          value: String(u.id),
          label: u.full_name
        })) ?? [])

  const salonNameById = new Map(salonOptions.map(option => [option.value, option.label]))

  const getTaskSalonName = (task: TaskListDto) => {
    if (task.salon?.name) return task.salon.name

    const salonId = task.salon?.id ?? task.salon_id
    if (salonId !== null && salonId !== undefined) {
      const fromOptions = salonNameById.get(String(salonId))
      if (fromOptions) return fromOptions
    }

    return ''
  }

  return (
    <>
      <PageFiltersContainer flexDirection="column">
        <Group gap={isMobile ? 12 : 20} flex={1} style={{ alignItems: 'flex-start' }}>
          <PageFilterMultiselect
            label="Салоны"
            placeholder={hasRestrictedSalonAccess ? undefined : selectedSalonIds.length > 0 ? '' : 'Выберите салоны'}
            value={hasRestrictedSalonAccess ? effectiveSalonIds : selectedSalonIds}
            onChange={value => setFilter('salon_id', value)}
            data={salonOptions}
            clearable
            readOnly={hasRestrictedSalonAccess}
            disabled={salonsLoading}
          />
          <PageFilterMultiselect
            label="Статус задачи"
            placeholder={selectedStatuses.length > 0 ? '' : 'Выберите статус'}
            value={selectedStatuses}
            onChange={value => setFilter('status', value as TaskStatus[])}
            data={statusOptions}
            clearable
          />

          {!isUserRole && (
            <PageFilterMultiselect
              label="Ответственное лицо"
              placeholder={hasRestrictedSalonAccess ? undefined : selectedResponsibleIds.length > 0 ? '' : 'Выберите'}
              value={hasRestrictedSalonAccess && currentUser?.id ? [String(currentUser.id)] : selectedResponsibleIds}
              onChange={value =>
                setFilter(
                  'responsible_ids',
                  value.map(v => String(v))
                )
              }
              data={recurringOptions}
              clearable
              readOnly={hasRestrictedSalonAccess}
            />
          )}
        </Group>

        <Group gap={isMobile ? 12 : 20} flex={1}>
          <PageDatePicker
            label="Дата начала"
            placeholder="Дата начала"
            value={filters.start_from ?? null}
            valueFormat="YYYY-MM-DD"
            onChange={value => setFilter('start_from', value || undefined)}
            clearable
          />

          <PageDatePicker
            label="Дата окончания"
            placeholder="Дата окончания"
            value={filters.start_to ?? null}
            valueFormat="YYYY-MM-DD"
            onChange={value => setFilter('start_to', value || undefined)}
            clearable
          />

          <PageSearchInput
            label="Поиск"
            placeholder="Поиск по названию"
            value={searchValue}
            onChange={e => setSearchValue(e.currentTarget.value)}
            onKeyDown={e => {
              if (e.key === 'Enter') {
                setFilter('q', searchValue)
              }
            }}
          />
        </Group>
      </PageFiltersContainer>

      <PageSubheading title="Список задач" />

      {isHeavyQuery && (
        <Alert color="yellow" title="Запрос заблокирован">
          Слишком широкий период поиска без фильтров. Пожалуйста, уточните фильтры для выполнения запроса.
        </Alert>
      )}

      <Stack className={style.stackTasks} style={{ gap: isMobile ? '12px' : '16px' }}>
        {isLoading && <Loader />}

        {isError && (
          <Text mt={10} size={isMobile ? 'md' : 'lg'} ta="center" mb="md">
            Не удалось загрузить список задач. Проверьте соединение или повторите попытку.
          </Text>
        )}

        {data && tasks.length === 0 && (
          <Text size={isMobile ? 'md' : 'lg'} c="dimmed" ta="center" mb="md">
            По вашему запросу ничего не найдено. Попробуйте изменить фильтры.
          </Text>
        )}

        {tasks.map(task => {
          if (!task) return null
          return (
            <TaskListItem
              key={task.id}
              salon_id={getTaskSalonName(task)}
              title={task.title}
              status={task.status}
              responsible={task.responsible_person ?? undefined}
              startAt={formatDate(task.start_at)}
              endAt={formatDate(task.end_at)}
              onClick={() => navigate(routes.taskView(String(task.id)))}
              editButton={isUserRole ? null : editButton(task)}
              deleteButton={isUserRole ? null : deleteButton(task)}
              restoreButton={isUserRole ? null : restoreButton ? restoreButton(task) : null}
            />
          )
        })}

        {hasNextPage && <div ref={sentinelRef}>{isFetchingNextPage && <Loader />}</div>}
      </Stack>
    </>
  )
}
