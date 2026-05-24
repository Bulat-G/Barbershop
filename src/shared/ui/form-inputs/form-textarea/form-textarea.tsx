import { Textarea, TextareaProps } from '@mantine/core'
import classes from './styles.module.scss'
import { useCommonFormStyles } from '../use-common-form-styles'

export function FormTextarea(props: TextareaProps) {
  const { formLabelStyles, formInputStyles, formInputErrorStyles } = useCommonFormStyles()
  const { classNames, styles, ...otherProps } = props
  return (
    <Textarea
      classNames={{
        input: classes.input,
        ...classNames
      }}
      styles={{
        label: formLabelStyles,
        input: formInputStyles,
        error: formInputErrorStyles,
        ...styles
      }}
      {...otherProps}
    />
  )
}
