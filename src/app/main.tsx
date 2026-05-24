import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { router } from './router-provider/router'
import { ThemeProvider } from './theme-provider/theme-provider'
import '@mantine/core/styles.css'
import '@mantine/dates/styles.css'
import '@mantine/notifications/styles.css'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './query-provider/query-client'
import { DatesProvider } from '@mantine/dates'
import '../shared/fonts/fonts.css'
import 'dayjs/locale/ru'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <DatesProvider settings={{ locale: 'ru', firstDayOfWeek: 1, weekendDays: [0, 6] }}>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>
      </DatesProvider>
    </ThemeProvider>
  </StrictMode>
)
