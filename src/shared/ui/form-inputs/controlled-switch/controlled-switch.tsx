import { useLayout } from '@/shared/libs/hooks'
import { Switch, SwitchProps } from '@mantine/core'
import { useController, Control, FieldPath, FieldValues } from 'react-hook-form'
import { useCommonFormStyles } from '../use-common-form-styles'

interface IControlledSwitchProps<T extends FieldValues> extends Omit<SwitchProps, 'checked' | 'onChange'> {
  name: FieldPath<T>
  control: Control<T>
  className?: string
}

export function ControlledSwitch<T extends FieldValues>({
  name,
  control,
  className,
  styles,
  ...switchProps
}: IControlledSwitchProps<T>) {
  const {
    field: { value, onChange, ref },
    fieldState: { error }
  } = useController({
    name,
    control
  })

  const { isMobile } = useLayout()
  const { formLabelStyles, formInputErrorStyles } = useCommonFormStyles()

  return (
    <Switch
      className={className}
      checked={!!value}
      onChange={event => onChange(event.currentTarget.checked)}
      ref={ref}
      error={error?.message}
      size="xl"
      styles={(theme, { checked }) => ({
        track: {
          backgroundColor: theme.colors.customColors[4],
          height: isMobile ? '38px' : '48px',
          '--switch-width': isMobile ? '54px' : '72px',
          boxShadow: '0px 0px 3px rgba(0, 0, 0, 0.24)',
          borderRadius: isMobile ? '14px' : '18px'
        },
        thumb: {
          backgroundColor: checked ? theme.colors.customColors[5] : '#fff',
          boxShadow: checked ? '0px 0px 4px rgba(0, 0, 0, 0.3)' : '',
          borderRadius: isMobile ? '12px' : '16px',
          '--switch-thumb-size': isMobile ? '32px' : '40px' //задает высоту и ширину thumb и используется для расчета анимации
        },
        label: formLabelStyles,
        error: formInputErrorStyles,
        ...styles
      })}
      {...switchProps}
    />
  )
}
