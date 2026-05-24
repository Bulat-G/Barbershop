import { createTheme, MantineColorsTuple, rem } from '@mantine/core'

const pink: MantineColorsTuple = [
  '#FFF9FD',
  '#FFF9FD', // из макета
  '#ffeefa', //вторичный цвет темы
  '#FFD2F1', // из макета
  '#eec0df',
  '#f8c2e7',
  '#FFBAE9', //основной цвет темы
  '#FF66D0', //вторичный цвет темы
  '#f940c2',
  '#f72dba'
]

const customColors: MantineColorsTuple = [
  '#E1E1E1', //вторичный цвет темы
  '#F9F9F9', //базовый цвет
  '#B0B0B0', //базовый цвет
  '#ffeefa', //вторичный цвет темы
  '#FFD2F1',
  '#FFBAE9', //основной цвет темы
  '#FF66D0', //вторичный цвет темы
  '#240019', //цвет текста
  '#3B3B3B', //цвет текста
  '#000000' //цвет текста
]

export const theme = createTheme({
  primaryColor: 'pink',

  colors: {
    pink,
    customColors
  },

  fontFamily: 'IBMPlexSans, sans-serif',

  headings: {
    fontFamily: 'SansationLight, sans-serif',
    fontWeight: '300'
  },

  defaultRadius: 'md',

  shadows: {
    xs: '0 2px 5px rgba(0, 0, 0, 0.1)',
    md: '0 3px 7px rgba(0, 0, 0, 0.1)',
    xl: '0 5px 10px rgba(0, 0, 0, 0.1)'
  },

  spacing: {
    xs: '0.625rem', // 10px
    sm: '0.75rem', // 12px
    md: '1rem', // 16px
    lg: '1.25rem', // 20px
    xl: '1.5rem' // 24px
  },

  breakpoints: {
    xxs: '25em'
  },

  components: {
    Title: {
      defaultProps: {
        c: 'var(--mantine-color-customColors-7)'
      }
    },
    Text: {
      defaultProps: {
        c: 'var(--mantine-color-customColors-7)'
      }
    },
    Alert: {
      defaultProps: {
        c: 'var(--mantine-color-customColors-7)'
      }
    },
    InputWrapper: {
      styles: {
        label: {
          color: 'var(--mantine-color-customColors-7)'
        }
      }
    }
  },

  other: {
    layoutBackground: '#F9F9F9',

    // Размеры иконок
    iconSizes: {
      sidebar: '30px'
    },

    // Настройки лейаута
    layout: {
      // Ширины
      maxWidth: rem(1540),
      contentMaxWidth: rem(1400),
      sidebarWidth: rem(148),

      // Высоты
      headerHeight: {
        mobile: 'auto',
        desktop: rem(120)
      },

      // Отступы
      padding: {
        header: {
          mobile: rem(12),
          desktop: rem(40)
        },
        sidebar: {
          top: rem(0),
          right: rem(18),
          bottom: rem(24),
          left: rem(40)
        },
        content: {
          mobile: {
            top: rem(0),
            horizontal: rem(12),
            bottom: rem(24)
          },
          desktop: {
            top: rem(0),
            right: rem(40),
            bottom: rem(24),
            left: rem(0)
          }
        }
      }
    }
  }
})
