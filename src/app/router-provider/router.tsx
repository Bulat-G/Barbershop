import { createBrowserRouter, redirect } from 'react-router-dom'
import { routes } from '@shared/configs/routs'
import { LazyLoginPage } from '@pages/login'
import { LazyRecoveryPassword } from '@pages/recovery-password'
import { LazyNotFound } from '@pages/not-found'
import { LazySalaryEditPage, LazySalaryPage, LazySalaryViewPage, LazySalaryCalculatePage } from '@pages/salary'
import { LazyCreateTaskPage, LazyViewTaskPage, LazyEditTaskPage, LazyTasksPage } from '@pages/tasks'
import { LazySalonCreatePage, LazySalonEditPage, LazySalonsPage } from '@pages/salons'
import { CommonLayout } from '@widgets/common-layout'
import { DashboardLayout } from '@widgets/dashboard-layout'
import { ProtectectedRoute } from '@/features/auth'
import { ProtectectedRoleRoute } from '@/features/role'
import { Permission } from '@/entities/role'
import { Header } from '@/widgets/header'
import { Sidebar } from '@/widgets/sidebar'

export const router = createBrowserRouter([
  {
    path: routes.home(),
    element: <DashboardLayout />,
    children: [
      {
        path: routes.login(),
        element: (
          <ProtectectedRoute forAuthorized={false}>
            <LazyLoginPage />
          </ProtectectedRoute>
        )
      },
      {
        path: routes.recoveryPassword(),
        element: (
          <ProtectectedRoute forAuthorized={false}>
            <LazyRecoveryPassword />
          </ProtectectedRoute>
        )
      },

      {
        element: (
          <ProtectectedRoute forAuthorized>
            <CommonLayout header={<Header />} sidebar={<Sidebar />} />
          </ProtectectedRoute>
        ),
        children: [
          {
            index: true,
            loader: () => redirect(routes.tasks())
          },

          {
            path: routes.salons(),
            element: (
              <ProtectectedRoleRoute permissionFor={Permission.PageSalonsListRead}>
                <LazySalonsPage />
              </ProtectectedRoleRoute>
            ),
            handle: { title: 'Салоны', requiresAuth: true }
          },
          {
            path: routes.salonCreate(),
            element: (
              <ProtectectedRoleRoute permissionFor={Permission.EntitySalonCreate}>
                <LazySalonCreatePage />
              </ProtectectedRoleRoute>
            ),
            handle: { title: 'Добавление салона', requiresAuth: true }
          },
          // {
          //   path: '/salons/:id',
          //   element: (
          //     <ProtectectedRoleRoute permissionFor={Permission.PageSalonRead}>
          //       <LazySalonViewPage />
          //     </ProtectectedRoleRoute>
          //   )
          // },
          {
            path: '/salons/:id/edit',
            element: (
              <ProtectectedRoleRoute permissionFor={Permission.PageSalonEdit}>
                <LazySalonEditPage />
              </ProtectectedRoleRoute>
            ),
            handle: { title: 'Редактирование салона', requiresAuth: true },
            loader: ({ params }) => {
              return params.id ?? null
            }
          },
          // {
          //   path: routes.staff(),
          //   element: (
          //     <ProtectectedRoleRoute permissionFor={Permission.PageUsersListRead}>
          //       <LazyStaffPage />
          //     </ProtectectedRoleRoute>
          //   ),
          //   handle: { title: 'Сотрудники', requiresAuth: true }
          // },
          // {
          //   path: '/staff/:id',
          //   element: (
          //     <ProtectectedRoleRoute permissionFor={Permission.PageUserRead}>
          //       <LazyStaffViewPage />
          //     </ProtectectedRoleRoute>
          //   ),
          //   handle: { title: 'Сотрудник', requiresAuth: true }
          // },
          // {
          //   path: '/staff/:id/edit',
          //   element: (
          //     <ProtectectedRoleRoute permissionFor={Permission.PageUserEdit}>
          //       <LazyStaffEditPage />
          //     </ProtectectedRoleRoute>
          //   ),
          //   handle: { title: 'Изменение сотрудника', requiresAuth: true }
          // },
          {
            path: routes.salary(),
            element: (
              <ProtectectedRoleRoute permissionFor={Permission.PageSalaryListRead}>
                <LazySalaryPage />
              </ProtectectedRoleRoute>
            ),
            handle: { title: 'Зарплаты', requiresAuth: true }
          },
          {
            path: '/salary/calculate',
            element: (
              <ProtectectedRoleRoute permissionFor={Permission.PageSalaryCreate}>
                <LazySalaryCalculatePage />
              </ProtectectedRoleRoute>
            ),
            handle: { title: 'Расчёт зарплаты', requiresAuth: true }
          },
          {
            path: '/salary/:id',
            element: (
              <ProtectectedRoleRoute permissionFor={Permission.PageSalaryRead}>
                <LazySalaryViewPage />
              </ProtectectedRoleRoute>
            ),
            handle: { title: 'Зарплата сотрудника', requiresAuth: true }
          },
          {
            path: '/salary/:id/edit',
            element: (
              <ProtectectedRoleRoute permissionFor={Permission.PageSalaryEdit}>
                <LazySalaryEditPage />
              </ProtectectedRoleRoute>
            ),
            handle: { title: 'Редактирование зарплаты', requiresAuth: true }
          },
          {
            path: routes.tasks(),
            element: (
              <ProtectectedRoleRoute permissionFor={Permission.PageTasksListRead}>
                <LazyTasksPage />
              </ProtectectedRoleRoute>
            ),
            handle: { title: 'Задачи', requiresAuth: true }
          },
          {
            path: '/tasks/create',
            element: (
              <ProtectectedRoleRoute permissionFor={Permission.PageTaskEdit}>
                <LazyCreateTaskPage />
              </ProtectectedRoleRoute>
            ),
            handle: { title: 'Создание задачи', requiresAuth: true }
          },
          {
            path: '/tasks/:id',
            element: (
              <ProtectectedRoleRoute permissionFor={Permission.PageTaskRead}>
                <LazyViewTaskPage />
              </ProtectectedRoleRoute>
            ),
            handle: { title: 'Задача', requiresAuth: true }
          },
          {
            path: '/tasks/:id/edit',
            element: (
              <ProtectectedRoleRoute permissionFor={Permission.PageTaskEdit}>
                <LazyEditTaskPage />
              </ProtectectedRoleRoute>
            ),
            handle: { title: 'Редактирование задачи', requiresAuth: true }
          },

          {
            path: '*',
            element: <LazyNotFound />,
            handle: { title: '404', requiresAuth: true }
          }
        ]
      }
    ]
  }
])
