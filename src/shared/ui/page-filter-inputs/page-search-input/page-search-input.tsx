import { useLayout } from '@/shared/libs/hooks'
import { TextInput, TextInputProps } from '@mantine/core'
import { Icon } from '../../icon/icon'
import classes from '../styles.module.scss'

type TPageSearchInput = TextInputProps & {
  flex?: number
  minWidth?: string
}

export function PageSearchInput({ flex, minWidth, ...props }: TPageSearchInput) {
  const { isMobile } = useLayout()
  const defaultMinWidth = isMobile ? '100%' : '200px'
  return (
    <TextInput
      leftSection={<Icon variant="search" size="25px" className={classes.icon} />}
      classNames={classes}
      styles={() => ({
        root: {
          flex: flex ?? 1,
          minWidth: minWidth ?? defaultMinWidth
        }
      })}
      {...props}
    />
  )
}
