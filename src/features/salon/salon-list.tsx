import { useSalonsQuery } from '@/entities/salon'
import { useLayout } from '@/shared/libs/hooks'
import { SalonItem } from '@/shared/ui/salon-item'
import { Flex, Text } from '@mantine/core'
import { SalonDelete } from './salon-delete'
import { IconButton } from '@/shared/ui/icon-button'
import { useNavigate } from 'react-router-dom'
import { hasAccess, Permission } from '@/entities/role'
import { useSessionStore } from '@/entities/auth'
import { routes } from '@/shared/configs/routs'
import { Loader } from '@/shared/ui/loader'

export const SalonList = () => {
  const navigate = useNavigate()
  const { data: salons, isLoading, isError } = useSalonsQuery()
  const userRole = useSessionStore(s => s.user?.role)
  const hasEditAccess = userRole ? hasAccess(userRole, Permission.EntitySalonEdit) : false
  const hasDeleteAccess = userRole ? hasAccess(userRole, Permission.EntitySalonDelete) : false
  const { isMobile } = useLayout()

  const deleteButton = (id: string) => {
    return <SalonDelete disabled={!hasDeleteAccess} id={id} />
  }

  const editButton = (id: string) => {
    return (
      <IconButton variant="edit" disabled={!hasEditAccess} onClick={() => navigate(routes.salonEdit(id.toString()))} />
    )
  }

  return (
    <Flex gap={isMobile ? 8 : 16} direction="column">
      {isLoading && <Loader />}
      {isError && (
        <Text mt={10} size={isMobile ? 'md' : 'lg'} c="dimmed" ta="center" mb="md">
          Не удалось загрузить список салонов. Проверьте соединение или повторите попытку.
        </Text>
      )}
      {salons &&
        salons.map(salon => {
          if (salon.id === 'all_salons') return
          return (
            <SalonItem
              name={salon.name}
              admin={salon.admin ? salon.admin.full_name : '-'}
              editButton={editButton(salon.id)}
              deleteButton={deleteButton(salon.id)}
              key={salon.id}
            />
          )
        })}
      {salons && salons.length === 0 && (
        <Text mt={10} size={isMobile ? 'md' : 'lg'} c="dimmed" ta="center" mb="md">
          Салонов пока нет. Добавьте первый салон, чтобы начать работу.
        </Text>
      )}
    </Flex>
  )
}
