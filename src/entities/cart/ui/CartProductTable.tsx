import { Stepper, Text } from "@/shared/ui"
import type { CartItem } from "../model/types"
import './CartProductTable.css'

type CartProductTable = {
  cartItems: CartItem[] | null
}

export const CartProductTable = ({ cartItems }: CartProductTable) => {
  if (!cartItems) {
    return (
        <h4>Корзина пуста.</h4>
    )
  }

  return (
    <table className="cart-product-table">
      <thead>
        <th><Text color="foreground">ПРОДУКТ</Text></th>
        <th><Text color="foreground">ЦЕНА</Text></th>
        <th><Text color="foreground">КОЛИЧЕСТВО</Text></th>
        <th><Text color="foreground">ИТОГО</Text></th>
        <th></th>
      </thead>
      <tbody>
        {
          cartItems?.map((item) => (
            <tr className="cart-product-table__row">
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
              <td>
                <Text size="big">{(item.quantity * item.price).toLocaleString()} ₽</Text>
              </td>
              <td>
                <button className="cart-product-table__remove">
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