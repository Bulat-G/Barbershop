import { useSessionStore } from '@/entities/auth'
import { useNavigate } from 'react-router-dom'
import { SalonList } from '@/features/salon/salon-list'
import { Button } from '@/shared/ui/button'
import { Icon } from '@/shared/ui/icon/icon'
import { PageContainer } from '@/shared/ui/page-container'
import { PageSubheading } from '@/shared/ui/page-subheading'
import { routes } from '@/shared/configs/routs'
import { hasAccess, Permission } from '@/entities/role'
import classes from './styles/salons-page.module.scss'

const SalonsPage = () => {
  const navigate = useNavigate()
  const userRole = useSessionStore(s => s.user?.role)
  const hasCreateAccess = userRole ? hasAccess(userRole, Permission.EntitySalonCreate) : false

  const handleCreateSalon = () => navigate(routes.salonCreate())

  return (
    <PageContainer>
      <PageSubheading title="Список салонов" />
      <Button type="button" className={classes.button} onClick={handleCreateSalon} disabled={!hasCreateAccess}>
        <Icon size={'18px'} variant={'plus'} className={classes.plus_icon} />
        Добавить салон
      </Button>
      <SalonList />
    </PageContainer>
  )
}

export default SalonsPage
