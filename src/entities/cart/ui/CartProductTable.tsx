import { Stepper, Text } from "@/shared/ui"
import type { Cart } from "../model/types"
import './CartProductTable.css'
import { useNavigate } from "react-router-dom"
import { ROUTES } from "@/shared/constans"

type CartProductTable = {
  cart: Cart | null,
  removeCartItem: (cartItemId: number) => void
}

export const CartProductTable = ({ cart, removeCartItem }: CartProductTable) => {
  const navigate = useNavigate()

  if (!cart?.cartItems || cart.cartItems.length < 1) {
    return (
      <h4 className="error-heading">Корзина пуста.</h4>
    )
  }

  return (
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
                  maxQuantity={10}
                  onIncrease={() => { }}
                  onDecrease={() => { }}
                />
              </td>
              <td><Text size="big">{(item.quantity * item.price).toLocaleString()} ₽</Text> </td>
              <td>
                <button
                  className="cart-product-table__remove"
                  onClick={() => removeCartItem(item.cartItemId)}
                >
                  <img src="/icons/remove.svg" alt="" />
                </button>
              </td>
            </tr>
          ))
        }
      </tbody>
    </table>
  )
}