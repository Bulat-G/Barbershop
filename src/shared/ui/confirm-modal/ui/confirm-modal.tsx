import { modals } from '@mantine/modals'
import { Text } from '@mantine/core'
import { Loader } from '@shared/ui/loader'

interface IConfirmModal {
  title?: string
  description?: string
  confirmText?: string
  cancelText?: string
  onConfirm: () => void
  isLoading: boolean
  isMobile: boolean
}

export const ConfirmModal = ({
  title = 'Подтвердите действие',
  description = 'Вы уверены?',
  confirmText = 'Да',
  cancelText = 'Нет',
  onConfirm,
  isLoading = false,
  isMobile
}: IConfirmModal) => {
  modals.openConfirmModal({
    title: (
      <Text
        style={{
          fontSize: isMobile ? '16px' : '20px',
          fontFamily: 'Sansation',
          fontWeight: '400'
        }}
      >
        {title}
      </Text>
    ),
    children: <Text size={isMobile ? 'sm' : 'md'}> {description} </Text>,
    labels: { confirm: confirmText, cancel: cancelText },
    confirmProps: {
      disabled: isLoading,
      leftSection: isLoading ? <Loader /> : null
    },
    onConfirm
  })
}
