import { useLayout } from '@/shared/libs/hooks'
import classes from './style.module.scss'
import { ReactNode } from 'react'
import { useMantineTheme } from '@mantine/core'
import clsx from 'clsx'

type TPageContainer = {
  children: ReactNode
  className?: string
}

export function PageContainer({ children, className }: TPageContainer) {
  const { isMobile } = useLayout()
  const theme = useMantineTheme()
  return (
    <div
      className={clsx(classes.page_container, className)}
      style={{
        padding: isMobile ? '16px' : '24px',
        gap: isMobile ? '16px' : '20px',
        borderRadius: '20px',
        boxShadow: theme.shadows.xs
      }}
    >
      {children}
    </div>
  )
}
