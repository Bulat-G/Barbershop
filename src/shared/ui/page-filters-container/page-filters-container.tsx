import { useLayout } from '@/shared/libs/hooks'
import { Flex } from '@mantine/core'
import type { FlexProps } from '@mantine/core'
import classes from './style.module.scss'
import { ReactNode } from 'react'

type TPageFiltersContainer = {
  flexDirection?: FlexProps['direction']
  children?: ReactNode
}

export function PageFiltersContainer({ flexDirection, children }: TPageFiltersContainer) {
  const { isMobile } = useLayout()
  const defaultFlexDirection = isMobile ? 'column' : 'row'
  return (
    <Flex
      direction={flexDirection ?? defaultFlexDirection}
      gap={isMobile ? 12 : 20}
      wrap="wrap"
      className={classes.filters}
    >
      {children}
    </Flex>
  )
}
