import { useLayout } from '@/shared/libs/hooks'

export const useCommonFormStyles = () => {
  const { isMobile } = useLayout()

  const formLabelStyles = {
    fontFamily: 'SansationBold',
    marginBottom: '8px',
    fontSize: isMobile ? '16px' : '18px'
  }

  const formInputStyles = {
    fontFamily: 'Sansation',
    lineHeight: '100%',
    fontSize: isMobile ? '16px' : '18px',
    height: isMobile ? '40px' : '48px'
  }

  const formSelectStyles = {
    input: {
      fontFamily: 'Sansation',
      lineHeight: '100%',
      fontSize: isMobile ? '16px' : '18px',
      height: isMobile ? '40px' : '46px'
    },
    option: {
      fontSize: isMobile ? '14px' : '16px'
    }
  }

  const formPlaceholderStyles = {
    fontSize: isMobile ? '16px' : '18px',
    color: '#999'
  }

  const formInputErrorStyles = {
    marginTop: '8px',
    fontSize: '14px'
  }

  return { formLabelStyles, formInputStyles, formPlaceholderStyles, formInputErrorStyles, formSelectStyles }
}
