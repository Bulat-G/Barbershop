export enum Role {
  Superadmin = 'super_admin',
  Admin = 'admin_manager',
  User = 'user'
}

export const ROLE_DISPLAY_NAMES: Record<Role, string> = {
  [Role.Superadmin]: 'Супер-администратор',
  [Role.Admin]: 'Администратор-руководитель',
  [Role.User]: 'Пользователь'
}

export const ROLE_MAPPING: Record<string, Role> = {
  super_admin: Role.Superadmin,
  admin_manager: Role.Admin,
  user: Role.User
}

export function mapRole(roleString: string | Role): Role {
  if (Object.values(Role).includes(roleString as Role)) {
    return roleString as Role
  }
  return ROLE_MAPPING[String(roleString).trim().toLowerCase()] || Role.User
}

export function getRoleDisplayName(roleString: string | Role): string {
  const role = mapRole(roleString)
  return ROLE_DISPLAY_NAMES[role] || 'Пользователь'
}
