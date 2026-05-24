// import { createUrl, typeParams } from './utils/create-url'

export const routes = {
  home: () => '/',
  login: () => '/login',
  recoveryPassword: () => '/login/recovery',

  staff: () => '/staff',
  staffView: (id: string) => `/staff/${id}`,
  staffEdit: (id: string) => `/staff/${id}/edit`,

  salons: () => '/salons',
  salonCreate: () => '/salons/create',
  // salonView: (id: string) => `/salons/${id}`,
  salonEdit: (id: string) => `/salons/${id}/edit`,

  tasks: () => '/tasks',
  taskCreate: () => '/tasks/create',
  taskView: (id: string) => `/tasks/${id}`,
  taskEdit: (id: string) => `/tasks/${id}/edit`,

  salary: () => '/salary',
  salaryCalculate: () => '/salary/calculate',
  salaryView: (id: string) => `/salary/${id}`,
  salaryEdit: (id: string) => `/salary/${id}/edit`

  // TODO: remove it, just example
  // chunkDetails: (params: { id: string }, queryParams: typeParams) => createUrl('/chunk/:id', params, queryParams),
  // chunks: (queryParams: typeParams) => createUrl('/chunk/:id', {}, queryParams)
}
