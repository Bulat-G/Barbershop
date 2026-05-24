import { notifications as mantineNotifications } from '@mantine/notifications'
import { NotificationProps, NotificationType } from './types'
import { Icon, IconProps } from '@/shared/ui/icon/icon'

const typeColors: Record<NotificationType, string> = {
  success: 'teal',
  error: 'red',
  info: 'blue'
}

const typeIcons: Record<NotificationType, IconProps['variant']> = {
  success: 'check',
  error: 'x',
  info: 'info'
}

export const notification = {
  show: (props: NotificationProps) => {
    const color = props.type ? typeColors[props.type] : typeColors.info
    const iconVariant = props.type ? typeIcons[props.type] : typeIcons.info

    return mantineNotifications.show({
      styles: theme => ({
        root: {
          borderRadius: 16,
          border: `1px solid ${theme.colors.customColors[1]}`,
          shadow: theme.shadows.xs,
          margin: '20px 0 0'
        },
        title: { fontFamily: 'SansationBold, sans-serif', color: theme.colors.customColors[7] },
        description: { color: theme.colors.customColors[8] }
      }),
      color: color,
      icon: <Icon variant={iconVariant} size="24px" />,
      withCloseButton: true,
      ...props
    })
  },

  update: (props: NotificationProps) => {
    const color = props.type ? typeColors[props.type] : typeColors.info
    const iconVariant = props.type ? typeIcons[props.type] : typeIcons.info

    return mantineNotifications.update({
      styles: theme => ({
        root: {
          borderRadius: 16,
          border: `1px solid ${theme.colors.customColors[1]}`,
          shadow: theme.shadows.xs,
          margin: '20px 0 0'
        },
        title: { fontFamily: 'SansationBold, sans-serif', color: theme.colors.customColors[7] },
        description: { color: theme.colors.customColors[8] }
      }),
      color: color,
      icon: <Icon variant={iconVariant} size="24px" />,
      withCloseButton: true,
      ...props
    })
  },

  hide: (id: string) => {
    return mantineNotifications.hide(id)
  }
}
