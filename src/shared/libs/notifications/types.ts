import { NotificationData } from 'node_modules/@mantine/notifications/lib/notifications.store'

export type NotificationType = 'success' | 'error' | 'info'

export type NotificationProps = NotificationData & {
  type: NotificationType
}
