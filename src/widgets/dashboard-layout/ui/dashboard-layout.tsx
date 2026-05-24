import { Suspense } from 'react'
import { Outlet } from 'react-router-dom'
import { Loader } from '@shared/ui/loader'
import { useMantineTheme, Box } from '@mantine/core'

export const DashboardLayout: React.FC = () => {
  const theme = useMantineTheme()

  return (
    <Box
      bg={theme.other.layoutBackground}
      style={{
        minHeight: '100dvh',
        maxWidth: theme.other.layout.maxWidth,
        margin: '0 auto'
      }}
    >
      <Suspense fallback={<Loader />}>
        <Outlet />
      </Suspense>
    </Box>
  )
}
