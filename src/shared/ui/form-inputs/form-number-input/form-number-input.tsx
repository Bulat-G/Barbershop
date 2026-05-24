import { NumberInput, NumberInputProps } from '@mantine/core'
import { useCommonFormStyles } from '../use-common-form-styles'
import classes from './styles.module.scss'

export function FormNumberInput(props: NumberInputProps) {
  const { formLabelStyles, formInputStyles, formInputErrorStyles } = useCommonFormStyles()
  const { classNames, styles, ...otherProps } = props
  return (
    <NumberInput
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
}
