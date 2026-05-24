import { useParams } from 'react-router-dom'
import { useLayout } from '@/shared/libs/hooks'
import { Loader, Title, Text } from '@mantine/core'
import { useSalaryByIdQuery } from '@/entities/salary'
import classes from '../styles/salary-page.module.scss'

const SalaryEditPage: React.FC = () => {
  const { id } = useParams()
  const { isMobile } = useLayout()

  const { data: salary, isLoading, isError } = useSalaryByIdQuery(id || '')

  if (isLoading) return <Loader />

  if (isError || !salary) {
    return (
      <div className={classes.page_container} style={{ padding: isMobile ? '16px' : '24px' }}>
        <Text c="red">Зарплата не найдена</Text>
      </div>
    )
  }

  // Здесь можно использовать форму редактирования
  // Пока просто заглушка
  return (
    <div
      className={classes.page_container}
      style={{
        padding: isMobile ? '16px' : '24px',
        gap: isMobile ? '16px' : '20px',
        borderRadius: '20px'
      }}
    >
      <Title
        order={2}
        c={'#240019'}
        styles={{
          root: {
            fontSize: isMobile ? '20px' : '24px'
          }
        }}
      >
        Редактирование зарплаты
      </Title>
      <Text>Страница в разработке</Text>
    </div>
  )
}

export default SalaryEditPage
