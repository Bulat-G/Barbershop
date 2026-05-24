import React from 'react'

const LazyCreateTaskPage = React.lazy(() => import('./ui/create-task-page.tsx'))
const LazyViewTaskPage = React.lazy(() => import('./ui/view-task-page.tsx'))
const LazyEditTaskPage = React.lazy(() => import('./ui/edit-task-page.tsx'))
const LazyTasksPage = React.lazy(() => import('./ui/tasks-page.tsx'))

export { LazyCreateTaskPage, LazyViewTaskPage, LazyEditTaskPage, LazyTasksPage }
