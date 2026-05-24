import { useParams } from 'react-router-dom'
import { useLayout } from '@/shared/libs/hooks'
import { useSalaryByIdQuery } from '@/entities/salary'
import { Loader, Title, Paper, Flex, Text, Button } from '@mantine/core'
import { IconButton } from '@/shared/ui/icon-button'
import { useNavigate } from 'react-router-dom'
import { routes } from '@/shared/configs/routs'
import classes from '../styles/salary-page.module.scss'
import { useSessionStore } from '@/entities/auth'
import { hasAccess, Permission } from '@/entities/role'

const SalaryViewPage: React.FC = () => {
  const { id } = useParams()
  const { isMobile } = useLayout()
  const navigate = useNavigate()

  const userRole = useSessionStore(s => s.user?.role)
  const hasEditAccess = userRole ? hasAccess(userRole, Permission.PageSalaryEdit) : false

  const { data: salary, isLoading, isError } = useSalaryByIdQuery(id || '')

  const formatNumber = (num: number) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ru-RU')
  }

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('ru-RU')
  }

  if (isLoading) return <Loader />

  if (isError || !salary) {
    return (
      <div className={classes.page_container} style={{ padding: isMobile ? '16px' : '24px' }}>
        <Text c="red">Зарплата не найдена</Text>
      </div>
    )
  }

  return (
    <div
      className={classes.page_container}
      style={{
        padding: isMobile ? '16px' : '24px',
        gap: isMobile ? '16px' : '20px',
        borderRadius: '20px'
      }}
    >
      <Flex justify="space-between" align="center" wrap="wrap" gap={16}>
        <Title
          order={2}
          c={'#240019'}
          styles={{
            root: {
              fontSize: isMobile ? '20px' : '24px'
            }
          }}
        >
          Просмотр зарплаты
        </Title>
        <IconButton variant="edit" disabled={!hasEditAccess} onClick={() => navigate(routes.salaryEdit(id!))} />
      </Flex>

      <Paper shadow="xs" p={isMobile ? 20 : 30} radius={20}>
        <Flex direction="column" gap={24}>
          {/* Салон */}
          <div>
            <Text size="sm" c="dimmed">
              Салон
            </Text>
            <Text size={isMobile ? '24px' : '28px'} fw={500} c="#240019">
              {salary.salon_name} ({salary.salon_admin})
            </Text>
          </div>

          {/* Администратор и период */}
          <GridSimple cols={isMobile ? 1 : 2} gap={20}>
            <div>
              <Text size="sm" c="dimmed">
                Администратор
              </Text>
              <Text size="lg" fw={500}>
                {salary.employee_name}
              </Text>
            </div>
            <div>
              <Text size="sm" c="dimmed">
                Период
              </Text>
              <Text size="lg" fw={500}>
                {formatDate(salary.period_start)} - {formatDate(salary.period_end)}
              </Text>
            </div>
          </GridSimple>

          {/* Зарплата */}
          <Paper bg="#f9f9f9" p={20} radius={16}>
            <Text size="sm" c="dimmed" mb={8}>
              Итоговая заработная плата
            </Text>
            <Text size={isMobile ? '36px' : '48px'} fw={700} c="#240019">
              {formatNumber(salary.total_salary)} ₽
            </Text>
          </Paper>

          {/* Дата расчёта */}
          <div>
            <Text size="sm" c="dimmed">
              Дата и время расчёта
            </Text>
            <Text size="md" fw={500}>
              {formatDateTime(salary.calculated_at)}
            </Text>
          </div>

          {/* Кнопка назад */}
          <Button className={classes.back_button} onClick={() => navigate(routes.salary())} mt={20}>
            Вернуться к списку
          </Button>
        </Flex>
      </Paper>
    </div>
  )
}

export default SalaryViewPage

// Вспомогательный компонент для сетки
const GridSimple = ({ children, cols, gap }: { children: React.ReactNode; cols: number; gap?: number }) => {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gap: gap || 16
      }}
    >
      {children}
    </div>
  )
}
