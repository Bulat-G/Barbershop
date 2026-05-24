import { DatePickerInput, DatePickerInputProps } from '@mantine/dates'
import { useLayout } from '@/shared/libs/hooks'
import classes from '../styles.module.scss'

type TPageDatePicker<TType extends 'default' | 'multiple' | 'range'> = DatePickerInputProps<TType> & {
  flex?: number
  minWidth?: string
}

export function PageDatePicker<TType extends 'default' | 'multiple' | 'range' = 'default'>({
  flex,
  minWidth,
  ...props
}: TPageDatePicker<TType>) {
  const { isMobile } = useLayout()
  const defaultMinWidth = isMobile ? '100%' : '200px'
  return (
    <DatePickerInput
      highlightToday
      popoverProps={{
        transitionProps: { transition: 'pop', duration: 200 }
      }}
      {...props}
      locale="ru"
      firstDayOfWeek={1}
      classNames={classes}
      styles={() => ({
        root: {
          flex: flex ?? 1,
          minWidth: minWidth ?? defaultMinWidth
        }
      })}
    />
  )
}
