import { TextInput, TextInputProps } from '@mantine/core'
import { useController, Control, FieldValues, FieldPath } from 'react-hook-form'
import classes from './styles.module.scss'
import { useCommonFormStyles } from '../use-common-form-styles'

interface IControlledTextInputProps<T extends FieldValues> extends TextInputProps {
  name: FieldPath<T>
  control: Control<T>
  label?: string
  placeholder?: string
  className?: string
}

type TFormTextInpotProps<T extends FieldValues> =
  | ({ type: 'uncontrolled' } & TextInputProps)
  | ({ type?: 'controlled' } & IControlledTextInputProps<T>)

export function FormTextInput<T extends FieldValues>(props: TFormTextInpotProps<T>) {
  const { formLabelStyles, formInputStyles, formInputErrorStyles } = useCommonFormStyles()
  if (props.type === 'uncontrolled') {
    const { classNames, styles, ...otherProps } = props
    return (
      <TextInput
        classNames={{ ...classes, ...classNames }}
        styles={{
          label: formLabelStyles,
          input: formInputStyles,
          error: formInputErrorStyles,
          ...styles
        }}
        {...otherProps}
      />
    )
  } else {
    return <ControlledTextInput {...props} />
  }
}

function ControlledTextInput<T extends FieldValues>(props: IControlledTextInputProps<T>) {
  const { formLabelStyles, formInputStyles, formInputErrorStyles } = useCommonFormStyles()
  const { name, control, label, placeholder, classNames, styles, ...otherProps } = props
  const {
    field,
    fieldState: { error }
  } = useController({ name, control })
  return (
    <TextInput
      label={label}
      placeholder={placeholder}
      error={error?.message}
      classNames={{ ...classes, ...classNames }}
      styles={{
        label: formLabelStyles,
        input: formInputStyles,
        error: formInputErrorStyles,
        ...styles
      }}
      {...field}
      {...otherProps}
    />
  )
}
