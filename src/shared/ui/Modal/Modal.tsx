import { useEffect, type ReactNode } from "react"
import { Text } from "../Text/Text"
import './Modal.css'

type ModalProps = {
  title: string,
  subtitle: string,
  isOpen: boolean,
  onClose: () => void
  children?: ReactNode,
  className?: string
}

export const Modal = ({
  title,
  subtitle,
  children,
  isOpen,
  onClose,
  className = ''
}: ModalProps) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }

    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose])


  if (!isOpen) return


  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className={`modal-content ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h4>{title}</h4>
          <Text color="foreground">{subtitle}</Text>
        </div>
        <div className="modal-body">
          {children}
        </div>
      </div>
    </div>
  )
}