import { mapRole, Role } from './config/roles'
import { AccessLevels, Permission, RESTRICTED_PERMISSIONS } from './config/roles-permissions'

const ACCESS_LEVELS = [AccessLevels.read, AccessLevels.edit, AccessLevels.create, AccessLevels.delete]

export function hasAccess(role: Role | string, permissionFor: Permission): boolean {
  const normalizedRole = mapRole(role)

  const restrictions = RESTRICTED_PERMISSIONS[normalizedRole] ?? []

  const [scope, name, level] = permissionFor.split('.')
  const levelIndex = ACCESS_LEVELS.indexOf(level as AccessLevels)

  if (levelIndex === -1) {
    console.error(`Неизвестный уровень доступа в разрешении: ${permissionFor}`)
    return false
  }

  const requiredPermissions = ACCESS_LEVELS.slice(0, levelIndex + 1).map(l => `${scope}.${name}.${l}` as Permission)

  return !requiredPermissions.some(p => restrictions.includes(p))
}
