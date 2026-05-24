import { useMantineTheme, em } from '@mantine/core'
import { useMediaQuery } from '@mantine/hooks'

export const useLayout = () => {
  const theme = useMantineTheme()

  // Используем breakpoints из темы, конвертируем в em для медиа-запросов
  const isMobile = useMediaQuery(`(max-width: ${em(theme.breakpoints.sm)})`)
  const isDesktop = useMediaQuery(`(min-width: ${em(theme.breakpoints.lg)})`)
  const isTablet = !isMobile && !isDesktop

  const layout = theme.other.layout

  const getResponsiveValue = <T>(mobileValue: T, desktopValue: T): T => {
    return isMobile ? mobileValue : desktopValue
  }

  const getHeaderPadding = () => {
    const horizontalPadding = getResponsiveValue(layout.padding.header.mobile, layout.padding.header.desktop)
    return isTablet ? '0 24px' : `0 ${horizontalPadding}`
  }

  const getContentPadding = () => {
    if (isMobile) {
      const { top, horizontal, bottom } = layout.padding.content.mobile
      return `${top} ${horizontal} ${bottom}`
    }

    if (isTablet) {
      return '0 24px 24px'
    }

    const { top, right, bottom, left } = layout.padding.content.desktop
    return `${top} ${right} ${bottom} ${left}`
  }

  const getSidebarPadding = () => {
    const { top, right, bottom, left } = layout.padding.sidebar
    return `${top} ${right} ${bottom} ${left}`
  }

  return {
    // Значения
    dimensions: {
      maxWidth: layout.maxWidth,
      contentMaxWidth: layout.contentMaxWidth,
      sidebarWidth: layout.sidebarWidth
    },

    // Паддинги
    padding: {
      header: getHeaderPadding(),
      content: getContentPadding(),
      sidebar: getSidebarPadding()
    },

    // Breakpoints
    breakpoints: {
      isMobile,
      isTablet,
      isDesktop
    },

    // Утилиты
    getResponsiveValue,

    // Для обратной совместимости
    isMobile,
    isTablet,
    isDesktop,

    // Исходные значения (на случай если нужно что-то специфичное)
    theme,
    layoutConfig: layout
  }
}

// Экспортируем тип для использования в других местах
export type LayoutReturn = ReturnType<typeof useLayout>
