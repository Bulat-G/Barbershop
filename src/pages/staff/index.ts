import React from 'react'

const LazyStaffPage = React.lazy(() => import('./ui/staff-page.tsx'))
const LazyStaffViewPage = React.lazy(() => import('./ui/id/id.tsx'))
const LazyStaffEditPage = React.lazy(() => import('./ui/id/edit.tsx'))

export { LazyStaffPage, LazyStaffViewPage, LazyStaffEditPage }
