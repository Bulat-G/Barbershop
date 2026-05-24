import { SalonEdit } from '@/features/salon/salon-edit'
import { useLoaderData } from 'react-router-dom'
import { PageContainer } from '@/shared/ui/page-container'
import { Text } from '@mantine/core'

const SalonEditPage: React.FC = () => {
  const id: string | null = useLoaderData()

  return (
    <>
      <PageContainer>
        {id ? (
          <SalonEdit salonId={id} />
        ) : (
          <Text size="lg" m="md">
            Не удалось загрузить данные о салоне. Проверьте правильность введенных данных.
          </Text>
        )}
      </PageContainer>
    </>
  )
}

export default SalonEditPage
