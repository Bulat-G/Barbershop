import { ButtonProps } from '@mantine/core'
import { Button as MantineButton } from '@mantine/core'
import classes from './styles.module.scss'
import clsx from 'clsx'
import { useLayout } from '@/shared/libs/hooks'
import { Icon, IconProps } from '../icon/icon'

export type TIconButtonProps = ButtonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    buttonSize?: string
    iconSize?: string
    className?: string
  } & Pick<IconProps, 'variant'>

export const IconButton = (props: TIconButtonProps) => {
  const { isMobile } = useLayout()
  const { variant, buttonSize, iconSize, className, ...otherProps } = props

  const defaultIconSize = isMobile ? '24px' : '32px'
  const defaultButtonSize = isMobile ? '38px' : '48px'

  return (
    <MantineButton
      className={clsx(classes.button, className)}
      {...otherProps}
      styles={{
        root: {
          width: buttonSize || defaultButtonSize,
          height: buttonSize || defaultButtonSize,
          borderRadius: isMobile ? '14px' : '18px'
        }
      }}
    >
      <Icon variant={variant} size={iconSize || defaultIconSize} />
    </MantineButton>
  )
}
