import { Card, Flex, Text, Group } from '@mantine/core'
import { useLayout } from '@/shared/libs/hooks'
import { ReactNode } from 'react'
import classes from './salary-item.module.scss'

type TSalaryItem = {
  salonName: string
  salonAdmin: string
  employeeName: string
  totalSalary: number
  calculatedAt: string
  periodStart: string
  periodEnd: string
  editButton?: ReactNode
  viewButton?: ReactNode
}

export const SalaryItem = ({
  salonName,
  salonAdmin,
  employeeName,
  totalSalary,
  calculatedAt,
  periodStart,
  periodEnd,
  editButton,
  viewButton
}: TSalaryItem) => {
  const { isMobile } = useLayout()

  const formatNumber = (num: number) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ru-RU')
  }

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('ru-RU')
  }

  return (
    <Card padding={isMobile ? 16 : 24} radius={20} className={classes.card}>
      <Flex direction="column" gap={16}>
        {/* Заголовок с названием салона */}
        <Text size={isMobile ? '20px' : '24px'} fw={500} c="#240019" className={classes.salon_title}>
          {salonName} ({salonAdmin})
        </Text>

        {/* Основная информация */}
        <Flex direction={isMobile ? 'column' : 'row'} gap={isMobile ? 12 : 24} wrap="wrap">
          <Group gap={8} style={{ flex: 1 }}>
            <Text size="sm" c="dimmed">
              Администратор:
            </Text>
            <Text size="md" fw={500}>
              {employeeName}
            </Text>
          </Group>

          <Group gap={8} style={{ flex: 1 }}>
            <Text size="sm" c="dimmed">
              Период:
            </Text>
            <Text size="md" fw={500}>
              {formatDate(periodStart)} - {formatDate(periodEnd)}
            </Text>
          </Group>
        </Flex>

        {/* Зарплата и дата расчёта */}
        <Flex
          direction={isMobile ? 'column' : 'row'}
          justify="space-between"
          align={isMobile ? 'flex-start' : 'center'}
          gap={12}
        >
          <div className={classes.salary_block}>
            <Text size="sm" c="dimmed">
              Итоговая заработная плата, руб.:
            </Text>
            <Text size={isMobile ? '24px' : '28px'} fw={700} c="#240019">
              {formatNumber(totalSalary)} ₽
            </Text>
          </div>

          <div className={classes.date_block}>
            <Text size="sm" c="dimmed">
              Дата и время расчёта:
            </Text>
            <Text size="md" fw={500}>
              {formatDateTime(calculatedAt)}
            </Text>
          </div>
        </Flex>

        {/* Кнопки действий */}
        {(editButton || viewButton) && (
          <Flex justify="flex-end" gap={12} mt={8}>
            {viewButton}
            {editButton}
          </Flex>
        )}
      </Flex>
    </Card>
  )
}
