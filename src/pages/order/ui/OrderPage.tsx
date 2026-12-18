import { useCart } from "@/entities/cart"
import { OrderForm } from "@/entities/order"
import { ROUTES } from "@/shared/constans"
import { Navigate } from "react-router-dom"
import './OrderPage.css'
import { Text } from "@/shared/ui"
import { Checkout } from "@/widgets/checkout"
import { useCheckout } from "@/widgets/checkout/model/useCheckout"
import { useState } from "react"

export const OrderPage = () => {
  const {
    cart,
    isLoading,
    cartLength
  } = useCart()

  const { checkout } = useCheckout(cart)

  const [deliveryPrice, setDeliveryPrice] = useState(0)
  const [isSubmitting, setIsSubmitting] = useState(false)


  if (isLoading) return <h4 className="page">Загрузка...</h4>

  if (!cart) return <h4>Загрузка...</h4>
  if (cartLength === 0) return <Navigate to={ROUTES.CART} />


  return (
    <div className="page order-page">
      <Text className="page-heading">ОФОРМЛЕНИЕ ЗАКАЗА.</Text>
      <div className="order-page__content">
        <OrderForm
          checkout={checkout}
          setDeliveryPrice={setDeliveryPrice}
          setIsSubmitting={setIsSubmitting}
        />
        <Checkout
          cart={cart}
          showProducts
          deliveryPrice={deliveryPrice}
          isSubmitting={isSubmitting}
        />
      </div>
    </div>
  )
}