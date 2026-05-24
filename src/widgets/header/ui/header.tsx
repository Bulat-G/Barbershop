import { Group, Title } from '@mantine/core'
import { MenuContainer } from '@/widgets/menu/ui/menu-container'
import { useLayout } from '@/shared/libs/hooks'
import { SalonPanel } from '@/widgets/salon-panel'
import { useMatches } from 'react-router-dom'
import { useCurrentUserStore } from '@/entities/user/model/current-user-store'
import { Role } from '@/entities/role'

export const Header = () => {
  const { isDesktop, isMobile } = useLayout()
  const matches = useMatches()
  const title = (matches[matches.length - 1].handle as { title?: string })?.title
  const user = useCurrentUserStore(state => state.user)
  const userRole = user && user.role
  const isSuperadmin = userRole ? user.role === Role.Superadmin : false
  const isSalonPanelShown = Boolean(user?.salon || isSuperadmin)

  return (
    <Group
      w="100%"
      justify={!isDesktop ? 'space-between' : 'flex-start'}
      style={{
        marginBottom: isMobile ? '16px' : '26px',
        marginTop: isMobile ? '12px' : '24px',
        gap: isMobile ? '12px' : '26px'
      }}
    >
      <Group
        flex="1"
        justify={'flex-start'}
        align={isMobile ? 'flex-start' : 'center'}
        wrap={!isDesktop ? 'wrap' : 'nowrap'}
        style={{ flexDirection: isMobile ? 'column' : 'row', gap: isMobile ? '16px' : '26px' }}
      >
        {isSalonPanelShown && <SalonPanel isSuperadmin={isSuperadmin} salon={user?.salon} isButtonDisabled={true} />}

        <Title
          w={'auto'}
          order={1}
          size={isMobile ? '26px' : '32px'}
          ml={isSalonPanelShown ? '0' : { base: '16px', sm: '24px', lg: '130px' }}
          styles={{
            root: {
              order: isDesktop ? 2 : 3,
              paddingLeft: '2px'
            }
          }}
        >
          {title} | {user?.role_display || 'Пользователь'}
        </Title>
      </Group>
      {!isDesktop && (
        <div style={{ alignSelf: 'start' }}>
          <MenuContainer />
        </div>
      )}
    </Group>
  )
}
