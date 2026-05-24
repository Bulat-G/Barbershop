import { Role } from './roles'

export enum AccessLevels {
  read = `read`, // read - чтение/просмотр
  edit = `edit`, // edit - редактирование
  create = 'create', // create - создание
  delete = `delete` // delete - удаление
}

export enum Permission {
  //список салонов
  PageSalonsListRead = `page.salons-list.${AccessLevels.read}`,
  EntitySalonsListRead = `entity.salons-list.${AccessLevels.read}`,

  //салон
  PageSalonRead = `page.salon.${AccessLevels.read}`,
  PageSalonEdit = `page.salon.${AccessLevels.edit}`,
  PageSalonCreate = `page.salon.${AccessLevels.create}`,

  EntitySalonRead = `entity.salon.${AccessLevels.read}`,
  EntitySalonEdit = `entity.salon.${AccessLevels.edit}`,
  EntitySalonCreate = `entity.salon.${AccessLevels.create}`,
  EntitySalonDelete = `entity.salon.${AccessLevels.delete}`,

  //список сотрудников
  PageUsersListRead = `page.users-list.${AccessLevels.read}`,
  EntityUsersListRead = `entity.users-list.${AccessLevels.read}`,

  //сотрудник
  PageUserRead = `page.user.${AccessLevels.read}`,
  PageUserEdit = `page.user.e${AccessLevels.edit}`,
  PageUserCreate = `page.user.${AccessLevels.create}`,

  EntityUserRead = `entity.user.${AccessLevels.read}`,
  EntityUserEdit = `entity.user.${AccessLevels.edit}`,
  EntityUserCreate = `entity.user.${AccessLevels.create}`,
  EntityUserDelete = `entity.user.${AccessLevels.delete}`,

  //список задач
  PageTasksListRead = `page.tasks-list.${AccessLevels.read}`,
  EntityTasksListRead = `entity.tasks-list.${AccessLevels.read}`,

  //задача
  PageTaskRead = `page.task.${AccessLevels.read}`,
  PageTaskEdit = `page.task.${AccessLevels.edit}`,
  PageTaskCreate = `page.task.${AccessLevels.create}`,

  EntityTaskRead = `entity.task.${AccessLevels.read}`,
  EntityTaskEdit = `entity.task.${AccessLevels.edit}`,
  EntityTaskCreate = `entity.task.${AccessLevels.create}`,
  EntityTaskDelete = `entity.task.${AccessLevels.delete}`,

  //список зарплат сотрудников
  PageSalaryListRead = `page.salary-list.${AccessLevels.read}`,

  //зарплата сотрудника
  PageSalaryRead = `page.salary.${AccessLevels.read}`,
  PageSalaryEdit = `page.salary.${AccessLevels.edit}`,
  PageSalaryCreate = `page.salary.${AccessLevels.create}`,
  PageSalaryDelete = `page.salary.${AccessLevels.delete}`
}

//Список запрещенных к доступу прав
export const RESTRICTED_PERMISSIONS: Record<Role, Permission[]> = {
  [Role.Superadmin]: [Permission.PageSalaryEdit, Permission.PageSalaryCreate],

  [Role.Admin]: [
    Permission.PageSalonsListRead,
    Permission.EntitySalonsListRead,
    Permission.PageSalonCreate,
    Permission.EntitySalonCreate,
    Permission.PageSalonEdit,
    Permission.EntitySalonEdit
  ],

  [Role.User]: [
    Permission.PageSalonsListRead,
    Permission.EntitySalonsListRead,
    Permission.PageSalonRead,
    Permission.EntitySalonRead,

    Permission.PageUsersListRead,
    Permission.EntityUsersListRead,
    Permission.PageUserRead,
    Permission.EntityUserRead,

    Permission.PageTaskCreate,
    Permission.EntityTaskCreate,

    Permission.PageSalaryListRead,
    Permission.PageSalaryRead,
    Permission.PageSalaryEdit,
    Permission.PageSalaryCreate,
    Permission.PageSalaryDelete
  ]
}
