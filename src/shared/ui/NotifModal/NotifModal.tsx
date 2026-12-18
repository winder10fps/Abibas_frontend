import { Button } from "../Button/Button"
import { Modal } from "../Modal/Modal"
import './NotifMolad.css'

type NotifMoladProps = {
  message: string,
  isOpen: boolean
  onClose: () => void
}

export const NotifModal = ({
  message,
  isOpen,
  onClose
}: NotifMoladProps) => {
  return (
    <Modal
      title="Уведомление"
      subtitle={message}
      isOpen={isOpen}
      onClose={onClose}
      className='notif-modal'
    >
      <div className="modal__bottom-buttons">
        <Button
          type="button"
          variant="primary"
          onClick={onClose}
        >
          ОК
        </Button>
      </div>
    </Modal>
  )
}