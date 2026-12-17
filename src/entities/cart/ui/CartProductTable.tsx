import { Button, Modal, Stepper, Text } from "@/shared/ui"
import type { Cart, CartItem } from "../model/types"
import './CartProductTable.css'
import { useNavigate } from "react-router-dom"
import { ROUTES } from "@/shared/constans"
import { useState } from "react"

type ModalState = {
  isOpen: boolean,
  item: CartItem | undefined
}

export type CartProductTable = {
  cart: Cart | null,
  removeCartItem: (cartItemId: number) => void,
  changeCartItem: (cartItemId: number, newQuantity: number) => void
}

export const CartProductTable = ({ cart, removeCartItem, changeCartItem }: CartProductTable) => {
  const navigate = useNavigate()

  const [modalState, setModalState] = useState<ModalState>({
    isOpen: false,
    item: undefined
  })

  const handleModalClose = () => {
    setModalState({
      isOpen: false,
      item: undefined
    })
  }

  if (!cart?.cartItems || cart.cartItems.length < 1) {
    return (
      <h4 className="error-heading">Корзина пуста.</h4>
    )
  }


  return (
    <>
      <table className="cart-product-table">
        <thead>
          <tr>
            <th><Text color="foreground">ПРОДУКТ</Text></th>
            <th><Text color="foreground">ЦЕНА</Text></th>
            <th><Text color="foreground">КОЛИЧЕСТВО</Text></th>
            <th><Text color="foreground">ИТОГО</Text></th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {
            cart.cartItems?.map((item) => (
              <tr
                className="cart-product-table__row"
                key={item.cartItemId}
                onClick={() => navigate(ROUTES.PRODUCT(item.productItemId))}
              >
                <td className="cart-product-table__product-info">
                  <img
                    src={item.imageUrl}
                    alt="preview"
                    onError={(e) => {
                      e.currentTarget.onerror = null
                      e.currentTarget.src = '/images/tshirt.png'
                    }}
                  />
                  <div className="product-text">
                    <h5>{item.title}</h5>
                    <Text color="foreground">
                      {item.selectedColor} / Размер {item.selectedSize}
                    </Text>
                    <Text color="foreground">
                      {item.inStock ? 'В наличии · Готов к продаже' : 'Нет в наличии'}
                    </Text>
                  </div>
                </td>
                <td>
                  <Text size="big">{item.price.toLocaleString()} ₽</Text>
                </td>
                <td>
                  <Stepper
                    quantity={item.quantity}
                    maxQuantity={item.stockQuantity}
                    minQuantity={1}
                    onIncrease={() =>
                      changeCartItem(item.cartItemId, item.quantity + 1)
                    }
                    onDecrease={() =>
                      changeCartItem(item.cartItemId, item.quantity - 1)
                    }
                  />
                </td>
                <td><Text size="big">{(item.quantity * item.price).toLocaleString()} ₽</Text> </td>
                <td>
                  <button
                    className="cart-product-table__remove"
                    onClick={(e) => {
                      e.stopPropagation()
                      setModalState({
                        isOpen: true,
                        item: item
                      })
                    }}
                  >
                    <img src="/icons/remove.svg" alt="" />
                  </button>
                </td>
              </tr>
            ))
          }
        </tbody>
      </table>
      <Modal
        title="Подтверждение"
        subtitle='Вы уверены, что хотите удалить товар из корзины?'
        isOpen={modalState.isOpen}
        onClose={handleModalClose}
      >
        <div className="change-user-info-form__modal-buttons">
          <Button
            type="button"
            variant="secondary"
            onClick={handleModalClose}
          >
            Нет
          </Button>
          <Button
            type="button"
            variant="primary"
            onClick={() => {
              if (modalState.item)
                removeCartItem(modalState.item.cartItemId)
              handleModalClose()
            }}
          >
            Да
          </Button>
        </div>
      </Modal>
    </>
  )
}