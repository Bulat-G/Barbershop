import { modals } from '@mantine/modals'
import { Button, Text } from '@mantine/core'
import { IconButton, TIconButtonProps } from '@/shared/ui/icon-button'
import { useSalonMutations } from '@/entities/salon/api/salon-queries'
import { ApiError } from '@/shared/libs/api'
import { useLayout } from '@/shared/libs/hooks'
import { ConfirmModal } from '@shared/ui/confirm-modal'

interface ISalonDelete extends Omit<TIconButtonProps, 'variant'> {
  id: string
  disabled?: boolean
  confirmTitle?: string
  confirmDescription?: string
  confirmText?: string
  cancelText?: string
}

export const SalonDelete = ({
  id,
  disabled = false,
  confirmTitle = 'Удаление салона',
  confirmDescription = 'Вы уверены, что хотите удалить этот салон?',
  confirmText,
  cancelText,
  ...buttonProps
}: ISalonDelete) => {
  const { deleteSalonMutation } = useSalonMutations({ onError: onDeleteError })
  const handleConfirm = () => {
    deleteSalonMutation.mutate(id)
  }
  const { isMobile } = useLayout()

  function onDeleteError(e: ApiError) {
    const errorMessage = typeof e.errors === 'object' && e.errors !== null && 'error' in e.errors ? e.errors.error : ''

    if (e.status === 409) {
      const showMessage =
        typeof errorMessage === 'string'
          ? errorMessage
          : 'Невозможно удалить салон, так как к нему привязаны сотрудники или назначен руководитель. Сначала переназначьте или открепите сотрудников.'
      modals.open({
        title: (
          <Text
            style={{
              fontSize: isMobile ? '16px' : '20px',
              fontFamily: 'Sansation',
              fontWeight: '400'
            }}
          >
            Ошибка удаления салона
          </Text>
        ),
        children: (
          <>
            <Text size={isMobile ? 'sm' : 'md'}>{showMessage}</Text>
            <Button fullWidth onClick={() => modals.closeAll()} mt="md">
              Ok
            </Button>
          </>
        )
      })
    }
  }

  const confirmAndDelete = () => {
    ConfirmModal({
      title: confirmTitle,
      description: confirmDescription,
      confirmText,
      cancelText,
      isLoading: deleteSalonMutation.isPending,
      onConfirm: handleConfirm,
      isMobile: isMobile
    })
  }

  return (
    <IconButton
      variant="delete"
      onClick={confirmAndDelete}
      disabled={disabled || deleteSalonMutation.isPending}
      loading={deleteSalonMutation.isPending}
      {...buttonProps}
    />
  )
}
