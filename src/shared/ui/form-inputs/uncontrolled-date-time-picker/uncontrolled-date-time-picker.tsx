import { DateTimePicker, DateTimePickerProps } from '@mantine/dates'
import { useCommonFormStyles } from '../use-common-form-styles'
import classes from '../form-select/styles.module.scss'

export function UncontrolledDateTimePicker(props: DateTimePickerProps) {
  const { formLabelStyles, formInputStyles, formPlaceholderStyles, formInputErrorStyles } = useCommonFormStyles()
  const { classNames, styles, ...otherProps } = props

  return (
    <DateTimePicker
      highlightToday
      popoverProps={{
        transitionProps: { transition: 'pop', duration: 200 }
      }}
      locale="ru"
      firstDayOfWeek={1}
      classNames={{
        input: classes.input,
        ...classNames
      }}
      styles={() => ({
        label: formLabelStyles,
        input: {
          ...formInputStyles,
          '&:focus': {
            borderColor: '#ffbae9'
          }
        },
        placeholder: formPlaceholderStyles,
        error: formInputErrorStyles,
        ...styles
      })}
      {...otherProps}
    />
  )
}
