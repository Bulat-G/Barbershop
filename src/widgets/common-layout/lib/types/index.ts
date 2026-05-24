import { AppShellProps } from '@mantine/core'

export interface CommonLayoutProps {
  // Слоты для контента
  header?: React.ReactNode
  sidebar?: React.ReactNode
  children?: React.ReactNode

  // Пропсы для AppShell
  shellProps?: AppShellProps

  // Конфигурация
  disableAutoScroll?: boolean
  contentMaxWidth?: string | number
  fallback?: React.ReactNode
}
