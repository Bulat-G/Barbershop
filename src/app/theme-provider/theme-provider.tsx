import { MantineProvider, type MantineProviderProps } from '@mantine/core'
import { ModalsProvider } from '@mantine/modals'
import { Notifications } from '@mantine/notifications'
import { theme } from '@shared/configs/theme'

export const ThemeProvider = ({ children, ...props }: MantineProviderProps) => {
  return (
    <MantineProvider theme={theme} {...props}>
      <Notifications limit={5} position="top-right" autoClose={4000} />
      <ModalsProvider>{children}</ModalsProvider>
    </MantineProvider>
  )
}
