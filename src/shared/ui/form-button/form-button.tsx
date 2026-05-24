import { useLayout } from '@/shared/libs/hooks'
import { Button } from '@/shared/ui/button'
import classes from './styles.module.scss'
import clsx from 'clsx'
import { ButtonProps } from '@mantine/core'
import { ReactNode } from 'react'

type TFormButtonProps = ButtonProps &
  React.ComponentPropsWithoutRef<'button'> & {
    children: ReactNode
    variant: 'submit' | 'cancel' | 'delete' | 'restore' | 'filled' | 'cancelled' | 'back'
  }

export function FormButton({ children, variant, ...props }: TFormButtonProps) {
  const { isMobile } = useLayout()
  return (
    <Button
      type={variant === 'submit' ? 'submit' : 'button'}
      className={clsx(classes.button, classes[`${variant}_button`])}
      styles={{
        root: {
          height: isMobile ? '48px' : '62px',
          fontSize: isMobile ? '16px' : '18px',
          borderRadius: isMobile ? '14px' : '20px'
        }
      }}
      {...props}
    >
      {children}
    </Button>
  )
}
