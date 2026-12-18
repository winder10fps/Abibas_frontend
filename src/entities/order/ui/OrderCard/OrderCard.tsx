import { useState } from "react"
import type { Order } from "../../model/types"
import { Text } from "@/shared/ui"
import { getFirstItemInfo, getOrderPrice } from "../../lib/orderMethods"
import './OrderCard.css'
import { convartDate } from "@/shared/lib"
import { OrderInfoModal } from "../OrderInfoModal/OrderInfoModal"

type OrderCardProps = {
  order: Order,
  onRemoveOrder: (id: number) => void
}

export const OrderCard = ({
  order,
  onRemoveOrder
}: OrderCardProps) => {
  const [isOrderOpen, setIsOrderOpen] = useState(false)

  return (
    <>
      <div
        className="order-card"
        onClick={() => setIsOrderOpen(true)}
      >
        <h6>ORD-{order.id}</h6>
        <Text size="mini" color="foreground">
          {convartDate(order.createdAt)}
        </Text>
        {order.status === 'Delivered' &&
          <Text
            size="mini"
            className="status delivered"
          >
            Доставлено
          </Text>
        }
        {order.status === 'InProgress' &&
          <Text
            size="mini"
            color="accent"
            className=" status progress"
          >
            В пути
          </Text>
        }
        <Text size="mini" className="order-card__long-info">
          {getFirstItemInfo(order.lines)}
        </Text>
        <Text size="big">{getOrderPrice(order.lines)}</Text>
      </div>

      <OrderInfoModal
        order={order}
        isOpen={isOrderOpen}
        onClose={() => setIsOrderOpen(false)}
        onRemoveOrder={onRemoveOrder}
      />
    </>
  )
}