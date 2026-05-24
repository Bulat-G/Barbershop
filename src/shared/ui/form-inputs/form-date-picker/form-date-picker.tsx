import { DatePickerInput, DatePickerInputProps } from '@mantine/dates'
import { Control, FieldPath, FieldValues, useController } from 'react-hook-form'
import { useCommonFormStyles } from '../use-common-form-styles'
import classes from '../form-select/styles.module.scss'

type TControlledFormDatePicker<
  T extends FieldValues,
  TType extends 'default' | 'multiple' | 'range'
> = DatePickerInputProps<TType> & {
  name: FieldPath<T>
  control: Control<T>
  flex?: number
  minWidth?: string
}

type TFormDatePicker<T extends FieldValues, TType extends 'default' | 'multiple' | 'range'> =
  | ({
      variant: 'controlled'
    } & TControlledFormDatePicker<T, TType>)
  | ({ variant: 'uncontrolled' } & DatePickerInputProps<TType>)

export function FormDatePicker<T extends FieldValues, TType extends 'default' | 'multiple' | 'range' = 'default'>(
  props: TFormDatePicker<T, TType>
) {
  const { formLabelStyles, formInputStyles, formPlaceholderStyles, formInputErrorStyles } = useCommonFormStyles()

  if (props.variant === 'uncontrolled') {
    const { classNames, styles, ...otherProps } = props
    return (
      <DatePickerInput
        highlightToday
        popoverProps={{
          transitionProps: { transition: 'pop', duration: 200 }
        }}
        locale="ru"
        firstDayOfWeek={1}
        classNames={{ ...classes, ...classNames }}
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
  } else {
    return <ControlledFormDatePicker {...props} />
  }
}

function ControlledFormDatePicker<T extends FieldValues, TType extends 'default' | 'multiple' | 'range' = 'default'>(
  props: TControlledFormDatePicker<T, TType>
) {
  const { formLabelStyles, formInputStyles, formPlaceholderStyles, formInputErrorStyles } = useCommonFormStyles()
  const { name, control, classNames, styles, ...otherProps } = props
  const {
    field,
    fieldState: { error }
  } = useController({ name, control })

  return (
    <DatePickerInput
      highlightToday
      popoverProps={{
        transitionProps: { transition: 'pop', duration: 200 }
      }}
      locale="ru"
      firstDayOfWeek={1}
      error={error?.message}
      classNames={{ ...classes, ...classNames }}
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
      {...field}
      {...otherProps}
    />
  )
}
