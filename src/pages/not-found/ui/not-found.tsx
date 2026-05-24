import { routes } from '@/shared/configs/routs'
import { PageContainer } from '@/shared/ui/page-container'
import { PageSubheading } from '@/shared/ui/page-subheading'
import { Button, Text } from '@mantine/core'
import { useNavigate } from 'react-router-dom'

const NotFound: React.FC = () => {
  const navigate = useNavigate()
  return (
    <PageContainer>
      <PageSubheading title="Упс, страница не найдена" />
      <Text style={{ marginLeft: '16px' }}>Возможно, она была перемещена или удалена.</Text>
      <Button style={{ width: '200px', margin: '16px' }} onClick={() => navigate(routes.home())}>
        На главную
      </Button>
    </PageContainer>
  )
}

export default NotFound
