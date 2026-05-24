import { Select, SelectProps } from '@mantine/core'
import { useLayout } from '@/shared/libs/hooks'
import classes from '../styles.module.scss'

type TPageFilterSelect = SelectProps & {
  flex?: number
  minWidth?: string
}

export function PageFilterSelect({ flex, minWidth, ...props }: TPageFilterSelect) {
  const { isMobile } = useLayout()
  const defaultMinWidth = isMobile ? '100%' : '200px'
  return (
    <Select
      {...props}
      classNames={classes}
      comboboxProps={{ transitionProps: { transition: 'pop', duration: 200 } }}
      styles={() => ({
        root: {
          flex: flex ?? 1,
          minWidth: minWidth ?? defaultMinWidth
        }
      })}
    />
  )
}
