import { Button, ConfirmModal, Modal, Text } from "@/shared/ui"
import type { Order } from "../../model/types"
import './OrderInfoModal.css'
import { getOrderPrice } from "../../lib/orderMethods"
import { useState } from "react"

type OrderInfoModalProps = {
  order: Order
  isOpen: boolean,
  onClose: () => void
  onRemoveOrder: (id: number) => void
}

export const OrderInfoModal = ({
  order,
  isOpen,
  onClose,
  onRemoveOrder
}: OrderInfoModalProps) => {
  const [isConfirmOpen, setIsConfirmOpen] = useState(false)

  return (
    <Modal
      title={`Заказ №${order.id}`}
      subtitle='Информация о заказе'
      isOpen={isOpen}
      onClose={onClose}
    >
      <div className="order-modal__products">
        {
          order.lines.map((product) => (
            <div className="order-modal__product" key={order.id}>
              <img
                src={product.imageUrl}
                alt="preview"
                onError={(e) => {
                  e.currentTarget.onerror = null
                  e.currentTarget.src = '/images/tshirt.png'
                }}
              />
              <div className="order-modal__product-info">
                <h5>{product.title}</h5>
                <Text size="mini" color="foreground">
                  {product.selectedColor} / Размер {product.selectedSize}
                </Text>
                <Text size="mini" color="foreground">
                  {product.quantity} шт.
                </Text>
              </div>
              <Text size="big">{product.price.toLocaleString()} ₽</Text>
            </div>
          ))
        }
      </div>
      <div className="order-modal__info">
        <span>
          <Text color="foreground">Итого: </Text>
          <Text>{getOrderPrice(order.lines)}</Text>
        </span>

        <span>
          <Text color="foreground">Оплачено: </Text>
          <Text>
            •••• •••• •••• {order.payment?.last4}, {order.payment?.brand}
          </Text>
        </span>
      </div>

      <div className="order-modal__buttons">
        {order.status === "InProgress" &&
          <Button
            type="button"
            variant="secondary"
            onClick={() => setIsConfirmOpen(true)}
          >
            Отменить заказ
          </Button>
        }
        <Button
          type="button"
          variant="primary"
          onClick={onClose}
        >
          Закрыть
        </Button>
      </div>

      <ConfirmModal
        message="Вы уверены, что хотите отменить заказ?"
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={() => onRemoveOrder(order.id)}
      />
    </Modal>
  )
}