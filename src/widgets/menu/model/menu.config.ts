import { hasAccess, Permission, Role } from '@/entities/role'
import { routes } from '@/shared/configs/routs'
import type { IconVariant } from '@shared/ui/icon/icon-map'

export type MenuItem = {
  id: string
  icon: IconVariant
  label?: string
  route?: string
  onClick?: () => void
  disabled?: boolean
}

export function getTopMenuItems(role: Role): MenuItem[] {
  return [
    {
      id: 'home',
      icon: 'home',
      route: routes.tasks(),
      label: 'страница задач',
      disabled: !hasAccess(role, Permission.PageTasksListRead)
    },
    {
      id: 'clipboard',
      icon: 'clipboard',
      route: routes.taskCreate(),
      label: 'страница создания задачи',
      disabled: !hasAccess(role, Permission.PageTaskCreate)
    },
    {
      id: 'building',
      icon: 'building',
      route: routes.salons(),
      label: 'страница салонов',
      disabled: !hasAccess(role, Permission.PageSalonsListRead)
    },
    { id: 'termometr', icon: 'termometr', route: '/termometr', disabled: true },
    { id: 'stats', icon: 'statistic', route: '/stats', disabled: true },
    {
      id: 'money',
      icon: 'money',
      route: routes.salary(),
      label: 'страница расчета зарпалаты',
      disabled: !hasAccess(role, Permission.PageSalaryListRead)
    },
    { id: 'event', icon: 'event', route: '/events', disabled: true }
  ]
}

export function getBottomMenuItems(onExitClick: () => void): MenuItem[] {
  return [
    { id: 'bell', icon: 'bell', route: '/bells', disabled: true },
    { id: 'exit', icon: 'exit', onClick: onExitClick, label: 'выйти' }
  ]
}
