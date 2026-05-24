import { Button } from '@shared/ui/button'
import { Icon } from '@shared/ui/icon/icon'
import { ElementMenu } from './element-menu'
import { Menu, Overlay } from '@mantine/core'
import { useState } from 'react'
import { useLayout } from '@/shared/libs/hooks'

export function MenuContainer() {
  const { isDesktop, isMobile } = useLayout()
  const [opened, setOpened] = useState(false)

  if (isDesktop) {
    return <ElementMenu />
  }

  return (
    <div>
      {opened && <Overlay color="#000" backgroundOpacity={0.7} fixed />}
      <Menu offset={isMobile ? 12 : 32} opened={opened} onOpen={() => setOpened(true)} onClose={() => setOpened(false)}>
        <Menu.Target>
          <Button
            w={isMobile ? 72 : 96}
            h={isMobile ? 72 : 96}
            variant="subtle"
            aria-label="Открыть меню"
            c="black"
            styles={theme => ({
              root: {
                borderRadius: '20px',
                backgroundColor: '#fff',
                zIndex: 300,
                boxShadow: theme.shadows.xs
              }
            })}
          >
            <Icon variant="menu" size={isMobile ? '32px' : '40px'} />
          </Button>
        </Menu.Target>

        <Menu.Dropdown
          styles={{
            dropdown: {
              border: 0,
              padding: isMobile ? '0 0 0 8px' : '0 0 0 16px',
              backgroundColor: 'transparent',
              maxHeight: isMobile ? 'calc(100dvh - 100px)' : 'calc(100dvh - 160px)',
              overflowY: 'auto'
            }
          }}
        >
          <ElementMenu />
        </Menu.Dropdown>
      </Menu>
    </div>
  )
}
