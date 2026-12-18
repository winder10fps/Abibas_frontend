import { Button, SepparatorLine, Text } from "@/shared/ui"
import './Checkout.css'
import { DELIVERY_PRICE } from "@/shared/constans/delivery"
import { useCheckout } from "../model/useCheckout"
import type { Cart } from "@/entities/cart"
import { useNavigate } from "react-router-dom"
import { ROUTES } from "@/shared/constans"

type CheckoutProps = {
  cart: Cart
  deliveryPrice?: number
  showProducts?: boolean,
  isSubmitting: boolean
}


export const Checkout = ({
  cart,
  deliveryPrice = 0,
  showProducts = false,
  isSubmitting
}: CheckoutProps) => {
  const {
    checkout,
    cartLength,
    cartTotal,
    isLoading
  } = useCheckout(cart)

  const navigate = useNavigate()

  if (isLoading && !checkout) return

  return (
    <div className="checkout-wrapper">
      <div className="checkout">
        <div className="checkout__row">
          <h4>ЗАКАЗ</h4>
          <Text size="mini" color="foreground">
            ТОВАРЫ: {cartLength}
          </Text>
        </div>

        {showProducts &&
          <>
            <div className="checkout-cards">
              {checkout?.cartItems.map((product) => (
                <div className="checkout-product" key={product.cartItemId}>
                  <img
                    src={product.imageUrl}
                    alt="preview"
                    onError={(e) => {
                      e.currentTarget.onerror = null
                      e.currentTarget.src = '/images/tshirt.png'
                    }}
                  />
                  <div className="checout-product__text">
                    <h5>{product.title}</h5>
                    <Text size="mini" color="foreground">
                      {product.selectedColor} / {product.selectedSize} / {product.quantity} шт
                    </Text>
                    <Text size="mini" color="foreground">
                      {product.price.toLocaleString()} ₽
                    </Text>
                  </div>
                </div>
              ))}
            </div>
          </>
        }

        <SepparatorLine
          className={showProducts ? `first-sepparator` : ''}
        />

        <div className="checkout__row">
          <Text color="foreground">Итого</Text>
          <Text>{cartTotal.toLocaleString()} ₽</Text>
        </div>
        <div className="checkout__row">
          <Text color="foreground">Доставка</Text>
          <Text>
            {deliveryPrice === 0 ?
              'Бесплатно' :
              `${DELIVERY_PRICE.toLocaleString()} ₽`
            }
          </Text>
        </div>

        <SepparatorLine />

        <div className="checkout__row">
          <h5>ИТОГО</h5>
          <h3>{(cartTotal + deliveryPrice).toLocaleString()} ₽</h3>
        </div>

        {showProducts ?
          <Button
            type="submit"
            variant="primary"
            form='order-form'
            disabled={isSubmitting}
          >
            ОФОРМИТЬ ЗАКАЗ →
          </Button>
          :
          <Button
            type="button"
            variant="primary"
            disabled={cartLength < 1}
            onClick={() => navigate(ROUTES.ORDER)}
          >
            ОФОРМЛЕНИЕ ЗАКАЗА →
          </Button>
        }

        <div className="checkout__security">
          <img src="/icons/lock.svg" alt="" />
          <Text color="foreground" size="mini">
            Безопасная оплата · Зашифрованные платежи
          </Text>
        </div>
      </div>
      <Text size="mini" color="foreground">
        Есть вопросы по вашему заказу? support@abibas.com
      </Text>
    </div>
  )
}