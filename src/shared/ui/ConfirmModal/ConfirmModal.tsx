import { Button } from "../Button/Button"
import { Modal } from "../Modal/Modal"

type ConfirmModalProps = {
  message: string
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void

}

export const ConfirmModal = ({ message, isOpen, onClose, onConfirm }: ConfirmModalProps) => {
  return (
    <Modal
      title="Подтверждение"
      subtitle={message}
      isOpen={isOpen}
      onClose={onClose}
    >
      <div className="modal__bottom-buttons">
        <Button
          type="button"
          variant="secondary"
          onClick={onClose}
        >
          Нет
        </Button>
        <Button
          type="button"
          variant="primary"
          onClick={() => {
            onConfirm()
            onClose()
          }}
        >
          Да
        </Button>
      </div>
    </Modal>
  )
}