import { useState, useEffect, useCallback, useMemo } from 'react'
import { useSessionStore } from '@/entities/auth'
import { useCurrentUserStore } from '@/entities/user'
import { Role, hasAccess, Permission } from '@/entities/role'
import { useLayout } from '@/shared/libs/hooks'
import { Button } from '@mantine/core'
import { DatesRangeValue } from '@mantine/dates'
import { Icon } from '@/shared/ui/icon/icon'
import { IconButton } from '@/shared/ui/icon-button'
import { SalaryList } from '@/features/salary/salary-list'
import { useNavigate } from 'react-router-dom'
import { routes } from '@/shared/configs/routs'
import classes from './styles/salary-page.module.scss'
import 'dayjs/locale/ru'
import { PageContainer } from '@/shared/ui/page-container'
import { PageSubheading } from '@/shared/ui/page-subheading'
import { PageFiltersContainer } from '@/shared/ui/page-filters-container'
import { PageDatePicker, PageFilterSelect } from '@/shared/ui/page-filter-inputs'
import { useActiveEmployeesQuery } from '@/entities/user'
import { useSalonsQuery } from '@/entities/salon'
import type { ISalon } from '@/entities/salon'
import { refreshMockSalaries } from '@/entities/salary/api/salary-api'

const SalaryPage: React.FC = () => {
  const { isMobile } = useLayout()
  const navigate = useNavigate()

  const sessionUser = useSessionStore(s => s.user)
  const currentUser = useCurrentUserStore(s => s.user)

  const userRole = sessionUser?.role

  const [salonFilter, setSalonFilter] = useState<string>('all')
  const [adminFilter, setAdminFilter] = useState<string>('all')
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null])
  // ДОБАВЛЕНО: состояние готовности данных
  const [isDataReady, setIsDataReady] = useState(false)

  const isAdmin = userRole === Role.Admin
  const isSuperadmin = userRole === Role.Superadmin

  const adminSalonId = useMemo(() => {
    if (isAdmin && currentUser?.salon?.id) {
      return currentUser.salon.id.toString()
    }
    return null
  }, [isAdmin, currentUser])

  const adminSalonName = useMemo(() => {
    if (isAdmin && currentUser?.salon?.name) {
      return currentUser.salon.name
    }
    return null
  }, [isAdmin, currentUser])

  const { data: salons } = useSalonsQuery(isSuperadmin)

  // Загружаем данные и устанавливаем флаг готовности
  useEffect(() => {
    const loadData = async () => {
      setIsDataReady(false)
      try {
        if (isSuperadmin) {
          await refreshMockSalaries('super_admin')
        } else if (isAdmin && adminSalonId) {
          await refreshMockSalaries('admin_manager', adminSalonId)
        }
      } finally {
        setIsDataReady(true)
      }
    }
    loadData()
  }, [isSuperadmin, isAdmin, adminSalonId])

  useEffect(() => {
    if (isAdmin && adminSalonId) {
      setSalonFilter(adminSalonId)
    }
  }, [isAdmin, adminSalonId])

  const { data: adminsResponse } = useActiveEmployeesQuery()

  const filteredAllAdmins = useMemo(() => {
    const admins = (adminsResponse?.results || []).filter(admin => admin.salon != null)

    if (isAdmin && adminSalonId) {
      return admins.filter(admin => admin.salon?.id?.toString() === adminSalonId)
    }

    return admins
  }, [adminsResponse, isAdmin, adminSalonId])

  const salonOptions = useMemo(() => {
    if (isAdmin) {
      if (adminSalonId && adminSalonName) {
        return [
          {
            value: adminSalonId,
            label: adminSalonName
          }
        ]
      }
      return []
    }

    if (isSuperadmin) {
      const salonList = Array.isArray(salons) ? salons : []
      return [
        { value: 'all', label: 'Все салоны' },
        ...salonList
          .filter(salon => salon.id !== 'all_salons')
          .map((salon: ISalon) => ({
            value: salon.id.toString(),
            label: salon.name
          }))
      ]
    }

    return [{ value: 'all', label: 'Все салоны' }]
  }, [salons, isAdmin, isSuperadmin, adminSalonId, adminSalonName])

  const getFilteredAdmins = useCallback(
    (salonId: string) => {
      if (salonId === 'all') {
        return filteredAllAdmins.map(admin => ({
          value: admin.id.toString(),
          label: admin.full_name
        }))
      } else {
        return filteredAllAdmins
          .filter(admin => admin.salon?.id?.toString() === salonId)
          .map(admin => ({
            value: admin.id.toString(),
            label: admin.full_name
          }))
      }
    },
    [filteredAllAdmins]
  )

  const filteredAdmins = useMemo(() => {
    const admins = getFilteredAdmins(salonFilter)
    return [{ value: 'all', label: 'Все администраторы' }, ...admins]
  }, [salonFilter, getFilteredAdmins])

  useEffect(() => {
    if (adminFilter !== 'all') {
      const admins = getFilteredAdmins(salonFilter)
      const adminExists = admins.some(a => a.value === adminFilter)
      if (!adminExists) {
        setAdminFilter('all')
      }
    }
  }, [salonFilter, adminFilter, getFilteredAdmins])

  const hasEditAccess = userRole ? hasAccess(userRole, Permission.PageSalaryEdit) : false
  const hasCreateAccess = userRole ? hasAccess(userRole, Permission.PageSalaryCreate) : false

  const handleCalculateClick = () => {
    navigate('/salary/calculate')
  }

  const handleDateRangeChange = (value: DatesRangeValue) => {
    const dateValue: [Date | null, Date | null] = [
      value[0] ? new Date(value[0]) : null,
      value[1] ? new Date(value[1]) : null
    ]
    setDateRange(dateValue)
  }

  const handleSalonChange = (value: string | null) => {
    if (isAdmin) return
    setSalonFilter(value || 'all')
  }

  const handleAdminChange = (value: string | null) => {
    setAdminFilter(value || 'all')
  }

  const editButton = (id: string | number) => {
    return (
      <IconButton variant="edit" disabled={!hasEditAccess} onClick={() => navigate(routes.salaryEdit(id.toString()))} />
    )
  }

  const viewButton = (id: string | number) => {
    return <IconButton variant="data" onClick={() => navigate(routes.salaryView(id.toString()))} />
  }

  const filters = {
    salon_id: salonFilter,
    employee_id: adminFilter,
    start_date: dateRange[0]?.toISOString(),
    end_date: dateRange[1]?.toISOString()
  }

  return (
    <PageContainer>
      <PageFiltersContainer>
        <PageFilterSelect
          label="Салоны"
          placeholder="Выберите салон"
          data={salonOptions}
          value={salonFilter}
          onChange={handleSalonChange}
          disabled={isAdmin}
        />

        <PageFilterSelect
          label="Администраторы"
          placeholder="Выберите администратора"
          data={filteredAdmins}
          value={adminFilter}
          onChange={handleAdminChange}
        />

        <PageDatePicker
          type="range"
          label="Период"
          placeholder="Выберите период"
          value={dateRange}
          onChange={handleDateRangeChange}
          flex={1.5}
          minWidth={isMobile ? '100%' : '250px'}
        />
      </PageFiltersContainer>

      <Button
        className={classes.calculate_button}
        onClick={handleCalculateClick}
        disabled={!hasCreateAccess}
        leftSection={<Icon variant="plus" size="18px" />}
        w={{ base: '100%', xxs: 'fit-content' }}
      >
        Рассчитать зарплату
      </Button>

      <PageSubheading title="Список сотрудников" />

      <SalaryList filters={filters} editButton={editButton} viewButton={viewButton} isDataReady={isDataReady} />
    </PageContainer>
  )
}

export default SalaryPage
