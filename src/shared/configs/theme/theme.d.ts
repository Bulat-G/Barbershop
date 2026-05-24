import '@mantine/core'

declare module '@mantine/core' {
  export interface MantineThemeOther {
    layoutBackground: string
    layout: {
      maxWidth: string
      contentMaxWidth: string
      sidebarWidth: string
      headerHeight: {
        mobile: string
        desktop: string
      }
      padding: {
        header: {
          mobile: string
          desktop: string
          bottom: string
        }
        sidebar: {
          top: string
          right: string
          bottom: string
          left: string
        }
        content: {
          mobile: {
            top: string
            horizontal: string
            bottom: string
          }
          desktop: {
            top: string
            right: string
            bottom: string
            left: string
          }
        }
      }
    }
  }
}
