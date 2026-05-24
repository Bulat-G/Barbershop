import { MultiSelect, MultiSelectProps } from '@mantine/core'
import { useLayout } from '@/shared/libs/hooks'
import classes from '../styles.module.scss'

type TPageFilterMultiselect = MultiSelectProps & {
  flex?: number
  minWidth?: string
}

export function PageFilterMultiselect({ flex, minWidth, ...props }: TPageFilterMultiselect) {
  const { isMobile } = useLayout()
  const defaultMinWidth = isMobile ? '100%' : '200px'
  const isReadOnly = Boolean(props.readOnly)
  const isClearable = Boolean(props.clearable)
  return (
    <MultiSelect
      {...props}
      classNames={classes}
      comboboxProps={{ transitionProps: { transition: 'pop', duration: 200 } }}
      styles={() => ({
        root: {
          flex: flex ?? 1,
          minWidth: minWidth ?? defaultMinWidth
        },
        input: {
          cursor: isReadOnly ? 'default' : undefined,
          paddingInlineEnd: isClearable ? '48px' : undefined
        },
        section: {
          cursor: isReadOnly ? 'default' : undefined
        }
      })}
    />
  )
}
