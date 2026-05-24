import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { AppShell, Box, ScrollArea } from '@mantine/core'
import { useDisclosure, useElementSize } from '@mantine/hooks'
import { Loader } from '@shared/ui/loader'
import { CommonLayoutProps } from '../lib/types'
import { useLayout } from '@shared/libs/hooks/use-layout'

export const CommonLayout: React.FC<CommonLayoutProps> = ({
  header,
  sidebar,
  children,
  shellProps,
  disableAutoScroll = false,
  contentMaxWidth,
  fallback = <Loader size="xl" marginTop="5%" />
}) => {
  const [opened] = useDisclosure()
  const {
    dimensions,
    padding,
    breakpoints: { isDesktop },
    theme
  } = useLayout()

  const layoutBackground = theme.other.layoutBackground

  const { ref: headerRef, height: headerHeight } = useElementSize()

  const getFullHeight = (subtract?: string) => {
    const base = `calc(100dvh - ${headerHeight}px)`
    return subtract ? `calc(${base} - ${subtract})` : base
  }

  const fullHeight = getFullHeight()

  return (
    <Box
      style={{
        display: 'flex',
        justifyContent: 'center',
        width: '100%',
        minHeight: '100dvh',
        backgroundColor: 'white'
      }}
    >
      <Box
        style={{
          width: '100%',
          maxWidth: dimensions.maxWidth,
          backgroundColor: layoutBackground,
          position: 'relative'
        }}
      >
        <AppShell
          layout="alt"
          padding={0}
          header={{ height: headerHeight, collapsed: !header }}
          navbar={{
            width: dimensions.sidebarWidth,
            breakpoint: theme.breakpoints.lg,
            collapsed: {
              mobile: !sidebar || !opened,
              desktop: !sidebar
            }
          }}
          styles={{
            root: {
              width: '100%',
              maxWidth: dimensions.maxWidth,
              backgroundColor: layoutBackground,
              margin: '0 auto'
            },
            main: {
              width: '100%',
              minHeight: getFullHeight(),
              paddingLeft: sidebar && isDesktop ? dimensions.sidebarWidth : 0,
              paddingTop: header ? headerHeight : 0,
              backgroundColor: layoutBackground
            },
            header: {
              width: '100%',
              maxWidth: dimensions.maxWidth,
              backgroundColor: layoutBackground,
              margin: 0,
              position: 'absolute',
              left: 0,
              padding: padding.header,
              minHeight: headerHeight
            },
            navbar: {
              width: dimensions.sidebarWidth,
              top: headerHeight,
              backgroundColor: layoutBackground,
              position: 'absolute'
            }
          }}
          {...shellProps}
        >
          {/* Header */}
          {header && (
            <AppShell.Header withBorder={false}>
              <div
                ref={headerRef}
                style={{
                  backgroundColor: layoutBackground,
                  zIndex: 200,
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center'
                }}
              >
                {header}
              </div>
            </AppShell.Header>
          )}

          {/* Sidebar */}
          {sidebar && Boolean(headerHeight) && (
            <AppShell.Navbar
              withBorder={false}
              style={{
                backgroundColor: layoutBackground,
                height: fullHeight
              }}
            >
              <ScrollArea style={{ height: '100%', marginRight: '15%' }} scrollbarSize={6} type={'auto'}>
                <Box
                  style={{
                    padding: padding.sidebar,
                    height: fullHeight
                  }}
                >
                  {sidebar}
                </Box>
              </ScrollArea>
            </AppShell.Navbar>
          )}

          {/* Main Content */}

          <AppShell.Main>
            <Box
              style={{
                height: fullHeight,
                backgroundColor: layoutBackground
              }}
            >
              <ScrollArea
                style={{ height: '100%', width: '100%' }}
                scrollbarSize={6}
                type={disableAutoScroll ? 'never' : 'auto'}
              >
                <Box
                  style={{
                    maxWidth: contentMaxWidth || dimensions.contentMaxWidth,
                    margin: '0 auto',
                    padding: padding.content,
                    minHeight: fullHeight
                  }}
                >
                  <Suspense fallback={fallback}>{children || <Outlet />}</Suspense>
                </Box>
              </ScrollArea>
            </Box>
          </AppShell.Main>
        </AppShell>
      </Box>
    </Box>
  )
}
