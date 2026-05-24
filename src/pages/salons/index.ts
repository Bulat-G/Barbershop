import React from 'react'

const LazySalonsPage = React.lazy(() => import('./ui/salons-page.tsx'))
const LazySalonViewPage = React.lazy(() => import('./ui/id/id.tsx'))
const LazySalonEditPage = React.lazy(() => import('./ui/id/salon-edit-page.tsx'))
const LazySalonCreatePage = React.lazy(() => import('./ui/create-salon-page.tsx'))

export { LazySalonsPage, LazySalonViewPage, LazySalonEditPage, LazySalonCreatePage }
