import { useState } from 'react'
import 'dayjs/locale/ru'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm, Resolver } from 'react-hook-form'
import { DatesRangeValue } from '@mantine/dates'
import { Flex, Grid, Paper, Text, Loader } from '@mantine/core'
import { FormDatePicker, FormSelect, FormTextInput } from '@/shared/ui/form-inputs'
import { FormButton } from '@/shared/ui/form-button'
import { useLayout } from '@/shared/libs/hooks'
import { salaryCalculationSchema, type SalaryCalculationFormData } from '@/entities/salary'
import { useEmployeeCalculationDataQuery, useCalculateSalaryMutation } from '@/entities/salary'
import { useUsersQuery } from '@/entities/user'
import { Role } from '@/entities/role'
import classes from './styles/salary-calculator-form.module.scss'
import { useSessionStore } from '@/entities/auth'
import { useCurrentUserStore } from '@/entities/user'

type TSalaryCalculatorForm = {
  onCancel: () => void
  onSuccess?: (total: number, calculatedAt: string) => void
}

export function SalaryCalculatorForm({ onCancel, onSuccess }: TSalaryCalculatorForm) {
  const { isMobile } = useLayout()
  const userRole = useSessionStore(s => s.user?.role)
  const currentUser = useCurrentUserStore(s => s.user)
  const isAdmin = userRole === Role.Admin
  const [calculatedResult, setCalculatedResult] = useState<{ total: number; calculatedAt: string } | null>(null)
  const [selectedEmployee, setSelectedEmployee] = useState<string>('')
  const [period, setPeriod] = useState<[Date | null, Date | null]>([
    new Date(new Date().getFullYear(), 0, 1),
    new Date()
  ])

  // Получаем список администраторов
  const { data: usersResponse, isLoading: usersLoading } = useUsersQuery({
    isActive: true,
    role: [Role.User]
  })

  // Фильтруем пользователей по салону для Admin
  const filteredUsers = usersResponse?.results || []
  const finalUsers =
    isAdmin && currentUser?.salon?.id
      ? filteredUsers.filter(u => u.salon?.id?.toString() === currentUser.salon?.id.toString())
      : filteredUsers

  const admins = finalUsers.map(u => ({ value: u.id.toString(), label: u.full_name }))

  // Получаем автоподгружаемые данные
  const { data: autoData, isLoading: autoDataLoading } = useEmployeeCalculationDataQuery(
    selectedEmployee,
    period[0]?.toISOString() || '',
    period[1]?.toISOString() || '',
    !!selectedEmployee && !!period[0] && !!period[1]
  )

  const { calculateMutation } = useCalculateSalaryMutation({
    onSuccess: data => {
      setCalculatedResult({
        total: data.total,
        calculatedAt: data.calculated_at
      })
      if (onSuccess) onSuccess(data.total, data.calculated_at)
    }
  })

  const { handleSubmit, control, setValue } = useForm<SalaryCalculationFormData>({
    defaultValues: {
      employee_id: '',
      period_start: period[0] || new Date(new Date().getFullYear(), 0, 1),
      period_end: period[1] || new Date(),
      personal_sales: '',
      sales_percent: '',
      shift_rate: '',
      smm_bonus: ''
    },
    resolver: zodResolver(salaryCalculationSchema) as Resolver<SalaryCalculationFormData>
  })

  // Обработчик изменения выбора администратора
  const handleEmployeeChange = (value: string | null) => {
    if (value) {
      setSelectedEmployee(value)
      setValue('employee_id', value) // Важно! Обновляем значение в форме
    }
  }

  // Обработчик изменения периода для DatePicker
  const handlePeriodChange = (value: DatesRangeValue) => {
    // Преобразуем строки в Date объекты
    const dateValue: [Date | null, Date | null] = [
      value[0] ? new Date(value[0]) : null,
      value[1] ? new Date(value[1]) : null
    ]

    setPeriod(dateValue)
    if (dateValue[0]) setValue('period_start', dateValue[0])
    if (dateValue[1]) setValue('period_end', dateValue[1])
  }

  const onSubmit = (data: SalaryCalculationFormData) => {
    if (!autoData) return

    calculateMutation.mutate({
      employee_id: data.employee_id,
      period_start: data.period_start.toISOString(),
      period_end: data.period_end.toISOString(),
      revenue: autoData.revenue,
      shifts_count: autoData.shifts_count,
      hire_date: autoData.hire_date,
      experience: autoData.experience,
      personal_sales: Number(data.personal_sales.replace(/\s/g, '')),
      sales_percent: Number(data.sales_percent.replace(/\s/g, '')),
      shift_rate: Number(data.shift_rate.replace(/\s/g, '')),
      smm_bonus: Number(data.smm_bonus.replace(/\s/g, ''))
    })
  }

  const formatNumber = (value: string) => {
    return value.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={classes.form}>
      <Grid columns={1} gutter={isMobile ? 16 : 20}>
        {/* Выбор сотрудника и периода */}
        <Grid.Col span={1}>
          <Grid columns={isMobile ? 1 : 2} gutter={isMobile ? 16 : 20}>
            <Grid.Col span={1}>
              <FormSelect
                control={control}
                name="employee_id"
                label="Администратор"
                placeholder="Выберите администратора"
                data={admins}
                withAsterisk
                searchable
                nothingFoundMessage="Не найдено..."
                onChange={handleEmployeeChange}
                disabled={usersLoading}
              />
            </Grid.Col>
            <Grid.Col span={1}>
              <FormDatePicker
                variant="uncontrolled"
                type="range"
                label="Период расчёта"
                placeholder="Выберите период"
                value={period}
                onChange={handlePeriodChange}
                locale="ru"
                firstDayOfWeek={1}
              />
            </Grid.Col>
          </Grid>
        </Grid.Col>

        {/* Автоподгружаемые поля */}
        <Grid.Col span={1}>
          <Paper shadow="xs" p={isMobile ? 16 : 20} radius={20} bg="#f9f9f9">
            <Text size={isMobile ? '16px' : '18px'} fw={500} mb={16} c="#240019">
              Данные за период
            </Text>
            {autoDataLoading ? (
              <Flex justify="center" py={20}>
                <Loader color="#ffbae9" />
              </Flex>
            ) : autoData ? (
              <Grid columns={isMobile ? 1 : 2} gutter={16}>
                <Grid.Col span={1}>
                  <Text size="sm" c="dimmed">
                    Выручка:
                  </Text>
                  <Text size="lg" fw={500}>
                    {formatNumber(autoData.revenue.toString())} ₽
                  </Text>
                </Grid.Col>
                <Grid.Col span={1}>
                  <Text size="sm" c="dimmed">
                    Количество смен:
                  </Text>
                  <Text size="lg" fw={500}>
                    {autoData.shifts_count}
                  </Text>
                </Grid.Col>
                <Grid.Col span={1}>
                  <Text size="sm" c="dimmed">
                    Дата приёма:
                  </Text>
                  <Text size="lg" fw={500}>
                    {new Date(autoData.hire_date).toLocaleDateString('ru-RU')}
                  </Text>
                </Grid.Col>
                <Grid.Col span={1}>
                  <Text size="sm" c="dimmed">
                    Стаж:
                  </Text>
                  <Text size="lg" fw={500}>
                    {autoData.experience}
                  </Text>
                </Grid.Col>
              </Grid>
            ) : (
              <Text c="dimmed" ta="center" py={20}>
                Выберите сотрудника и период для загрузки данных
              </Text>
            )}
          </Paper>
        </Grid.Col>

        {/* Ручные поля */}
        <Grid.Col span={1}>
          <Paper shadow="xs" p={isMobile ? 16 : 20} radius={20} bg="#f9f9f9">
            <Text size={isMobile ? '16px' : '18px'} fw={500} mb={16} c="#240019">
              Данные для расчёта
            </Text>
            <Grid columns={isMobile ? 1 : 2} gutter={isMobile ? 16 : 20}>
              <Grid.Col span={1}>
                <FormTextInput
                  control={control}
                  name="personal_sales"
                  label="Личные продажи, ₽"
                  placeholder="0"
                  withAsterisk
                />
              </Grid.Col>
              <Grid.Col span={1}>
                <FormTextInput
                  control={control}
                  name="sales_percent"
                  label="% от продаж"
                  placeholder="0"
                  withAsterisk
                />
              </Grid.Col>
              <Grid.Col span={1}>
                <FormTextInput
                  control={control}
                  name="shift_rate"
                  label="Ставка за смену, ₽"
                  placeholder="0"
                  withAsterisk
                />
              </Grid.Col>
              <Grid.Col span={1}>
                <FormTextInput control={control} name="smm_bonus" label="Надбавка за СММ, ₽" placeholder="0" />
              </Grid.Col>
            </Grid>
          </Paper>
        </Grid.Col>

        {/* Результат расчёта */}
        {calculatedResult && (
          <Grid.Col span={1}>
            <Paper shadow="xs" p={isMobile ? 16 : 20} radius={20} bg="#e8f4e8">
              <Flex justify="space-between" align="center" wrap="wrap" gap={16}>
                <div>
                  <Text size="sm" c="dimmed">
                    Итоговая заработная плата
                  </Text>
                  <Text size={isMobile ? '28px' : '36px'} fw={700} c="#240019">
                    {formatNumber(calculatedResult.total.toString())} ₽
                  </Text>
                </div>
                <div>
                  <Text size="sm" c="dimmed">
                    Дата расчёта
                  </Text>
                  <Text size="md" fw={500}>
                    {new Date(calculatedResult.calculatedAt).toLocaleString('ru-RU')}
                  </Text>
                </div>
              </Flex>
            </Paper>
          </Grid.Col>
        )}

        {/* Кнопки */}
        <Grid.Col span={1}>
          <Flex className={classes.button_container} mt={20} gap={isMobile ? 12 : 20}>
            <FormButton variant="cancel" onClick={onCancel}>
              Отмена
            </FormButton>
            <FormButton
              variant="submit"
              type="submit"
              loading={calculateMutation.isPending}
              disabled={!autoData || autoDataLoading}
            >
              Рассчитать
            </FormButton>
          </Flex>
        </Grid.Col>
      </Grid>
    </form>
  )
}
