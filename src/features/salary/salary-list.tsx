import { useSalariesQuery } from '@/entities/salary'
import { useLayout } from '@/shared/libs/hooks'
import { Loader } from '@/shared/ui/loader'
import { SalaryItem } from '@/shared/ui/salary-item'
import { Flex, Text } from '@mantine/core'
import { ReactNode } from 'react'

type TSalaryList = {
  filters?: {
    salon_id?: string
    employee_id?: string
    start_date?: string
    end_date?: string
  }
  editButton?: (id: string | number) => ReactNode
  viewButton?: (id: string | number) => ReactNode
  isDataReady?: boolean
}

export const SalaryList: React.FC<TSalaryList> = ({ filters, editButton, viewButton, isDataReady = false }) => {
  const { data: salaries, isLoading, isError } = useSalariesQuery(filters)
  const { isMobile } = useLayout()

  // ИСПРАВЛЕНО: показываем загрузку пока данные не готовы
  if (!isDataReady || isLoading) return <Loader />

  if (isError) {
    return (
      <Text size={isMobile ? 'md' : 'lg'} c="dimmed" ta="center" mb="md">
        Не удалось загрузить данные. Проверьте соединение или повторите попытку.
      </Text>
    )
  }

  if (!salaries || salaries.length === 0) {
    return (
      <Text size={isMobile ? 'md' : 'lg'} c="dimmed" ta="center" mb="md">
        По вашему запросу ничего не найдено. Попробуйте изменить фильтры.
      </Text>
    )
  }

  return (
    <Flex gap={isMobile ? 12 : 20} direction="column">
      {salaries.map(salary => (
        <SalaryItem
          key={salary.id}
          salonName={salary.salon_name}
          salonAdmin={salary.salon_admin}
          employeeName={salary.employee_name}
          totalSalary={salary.total_salary}
          calculatedAt={salary.calculated_at}
          periodStart={salary.period_start}
          periodEnd={salary.period_end}
          editButton={editButton?.(salary.id)}
          viewButton={viewButton?.(salary.id)}
        />
      ))}
    </Flex>
  )
}
