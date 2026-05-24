import { SalaryCalculatorForm } from '@/features/salary/salary-calculator-form'
import { useNavigate } from 'react-router-dom'
import { routes } from '@/shared/configs/routs'
import { PageContainer } from '@/shared/ui/page-container'

const SalaryCalculatePage: React.FC = () => {
  const navigate = useNavigate()

  const handleCancel = () => {
    navigate(routes.salary())
  }

  const handleSuccess = (total: number, calculatedAt: string) => {
    // Можно добавить уведомление об успешном расчёте
    console.log('Расчёт выполнен:', { total, calculatedAt })
  }

  return (
    <PageContainer>
      <SalaryCalculatorForm onCancel={handleCancel} onSuccess={handleSuccess} />
    </PageContainer>
  )
}

export default SalaryCalculatePage
