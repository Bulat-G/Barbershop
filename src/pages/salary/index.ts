import React from 'react'

const LazySalaryPage = React.lazy(() => import('./ui/salary-page'))
const LazySalaryCalculatePage = React.lazy(() => import('./ui/calculate-page'))
const LazySalaryViewPage = React.lazy(() => import('./ui/id/id'))
const LazySalaryEditPage = React.lazy(() => import('./ui/id/edit'))

export { LazySalaryPage, LazySalaryCalculatePage, LazySalaryViewPage, LazySalaryEditPage }
