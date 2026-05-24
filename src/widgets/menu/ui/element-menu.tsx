import { Flex, NavLink, Button } from '@mantine/core'
import { Icon } from '@shared/ui/icon/icon'
import { getTopMenuItems, getBottomMenuItems, MenuItem } from '@widgets/menu/model/menu.config'
import { useLocation } from 'react-router-dom'
import { useLayout } from '@/shared/libs/hooks'
import { logoutUser, useSessionStore } from '@/entities/auth'
import { useCurrentUserStore } from '@/entities/user'
import { mapRole } from '@/entities/role'
import classes from './styles.module.scss'

export function ElementMenu() {
  const { isDesktop, isMobile } = useLayout()
  const location = useLocation()
  const clearSession = useSessionStore(state => state.clearSession)
  const clearUser = useCurrentUserStore(state => state.deleteUser)
  const user = useSessionStore(s => s.user)
  const role = user?.role
  const logout = () => {
    logoutUser().catch(err => console.warn(err))
    clearSession()
    clearUser()
  }

  const topMenuItems = role ? getTopMenuItems(mapRole(role)) : []
  const bottomMenuItems = getBottomMenuItems(() => logout())

  const renderButtons = (menu: MenuItem[]) => {
    return menu.map(item => {
      if (item.onClick && !item.route) {
        return (
          <Button
            key={item.id}
            w={isMobile ? 48 : 64}
            h={isMobile ? 48 : 64}
            disabled={item.disabled}
            {...(item.onClick ? { onClick: item.onClick } : {})}
            aria-label={item.label}
            onClick={item.onClick}
            style={{
              borderRadius: 'var(--mantine-radius-lg)',
              padding: isMobile ? '8px' : '8px 12px'
            }}
            className={classes.button}
          >
            <Icon variant={item.icon} size={isMobile ? '32px' : '40px'} />
          </Button>
        )
      }
      return (
        <NavLink
          key={item.id}
          w={isMobile ? 48 : 64}
          h={isMobile ? 48 : 64}
          href={item.route}
          active={location.pathname === item.route}
          disabled={item.disabled}
          {...(item.onClick ? { onClick: item.onClick } : {})}
          leftSection={<Icon variant={item.icon} size={isMobile ? '32px' : '40px'} />}
          aria-label={item.label}
          styles={theme => ({
            root: {
              borderRadius: 'var(--mantine-radius-lg)',
              '--mantine-color-gray-0': theme.colors.customColors[3],
              '--nl-bg': theme.colors.pink[6],
              '--nl-color': theme.colors.customColors[7],
              padding: isMobile ? '8px' : '8px 12px'
            }
          })}
        />
      )
    })
  }

  return (
    <nav
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: isDesktop ? 'space-between' : 'flex-start',
        height: '100%',
        width: isMobile ? 64 : 80,
        gap: isDesktop || isMobile ? 4 : 24,
        flexShrink: 0
      }}
    >
      <Flex
        direction="column"
        align="center"
        gap={4}
        styles={theme => ({
          root: {
            padding: isMobile ? '4px' : '8px',
            borderRadius: '20px',
            backgroundColor: '#fff',
            boxShadow: theme.shadows.xs
          }
        })}
      >
        {renderButtons(topMenuItems)}
      </Flex>

      <Flex
        direction="column"
        align="center"
        gap={4}
        styles={theme => ({
          root: {
            padding: isMobile ? '4px' : '8px',
            borderRadius: '20px',
            backgroundColor: '#fff',
            boxShadow: theme.shadows.xs
          }
        })}
      >
        {renderButtons(bottomMenuItems)}
      </Flex>
    </nav>
  )
}
