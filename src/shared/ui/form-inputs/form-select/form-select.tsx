import { Select, SelectProps } from '@mantine/core'
import { useController, Control, FieldValues, FieldPath } from 'react-hook-form'
import { useCommonFormStyles } from '../use-common-form-styles'
import classes from './styles.module.scss'

type TUncontrolledSelectProps = SelectProps

type TControlledSelectProps<T extends FieldValues> = SelectProps & {
  name: FieldPath<T>
  control: Control<T>
  label?: string
  data: { value: string; label: string }[]
  placeholder?: string
  className?: string
}

type TSelectProps<T extends FieldValues> =
  | ({ type: 'uncontrolled' } & TUncontrolledSelectProps)
  | ({ type?: 'controlled' } & TControlledSelectProps<T>)

export function FormSelect<T extends FieldValues>(props: TSelectProps<T>) {
  const { formLabelStyles, formSelectStyles, formInputErrorStyles } = useCommonFormStyles()
  if (props.type === 'uncontrolled') {
    const { label, data, placeholder, classNames, ...otherProps } = props
    return (
      <Select
        label={label}
        data={data}
        placeholder={placeholder}
        comboboxProps={{ transitionProps: { transition: 'pop', duration: 200 } }}
        classNames={{
          input: classes.input,
          ...classNames
        }}
        styles={{
          ...formSelectStyles,
          label: formLabelStyles,
          error: formInputErrorStyles
        }}
        {...otherProps}
      />
    )
  } else {
    return <ControlledFormSelect {...props} />
  }
}

function ControlledFormSelect<T extends FieldValues>(props: TControlledSelectProps<T>) {
  const { name, control, label, data, placeholder, classNames, ...otherProps } = props
  const { formLabelStyles, formSelectStyles, formInputErrorStyles } = useCommonFormStyles()

  const {
    field,
    fieldState: { error }
  } = useController({ name, control })

  return (
    <Select
      label={label}
      data={data}
      placeholder={placeholder}
      error={error?.message}
      comboboxProps={{ transitionProps: { transition: 'pop', duration: 200 } }}
      classNames={{
        input: classes.input,
        ...classNames
      }}
      styles={{
        ...formSelectStyles,
        label: formLabelStyles,
        error: formInputErrorStyles
      }}
      {...field}
      {...otherProps}
    />
  )
}
