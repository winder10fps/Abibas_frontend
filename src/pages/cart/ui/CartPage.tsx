import { CartProductTable, useCart } from "@/entities/cart"
import { CustomLink, Text } from "@/shared/ui"
import './CartPage.css'
import { ROUTES } from "@/shared/constans"
import { DELIVERY_PRICE } from "@/shared/constans/delivery"
import { Checkout } from "@/widgets/checkout"
import { useNavigate } from "react-router-dom"

export const CartPage = () => {
  const {
    cart,
    removeCartItem,
    cartLength,
    chengeCartItem,
    isFreeDelivery
  } = useCart()

  const navigate = useNavigate()

  if (!cart) return <h4 className="page">Загрузка...</h4>

  return (
    <div className="cart-page page">
      <div className="cart-page__heading">
        <Text size="mini" color="accent">ГОТОВ, КОГДА БУДЕШЬ ГОТОВ</Text>
        <Text className="page-heading">Корзина.</Text>
      </div>
      <CustomLink
        to={ROUTES.CATALOG}
        color="light"
        className="cart-page__catalog-link"
      >
        ← Продолжить покупки
      </CustomLink>
      <div className="cart-page__content">
        <div className="cart-page__content__left">
          <CartProductTable
            cart={cart}
            removeCartItem={removeCartItem}
            changeCartItem={chengeCartItem}
          />
          {isFreeDelivery && cartLength > 0 &&
            <Text size="mini">
              Ваш заказ подлежит бесплатной доставке.
            </Text>
          }
          <div className="cart-page__content-note">
            <h6>СОЗДАН ДЛЯ ПРЕОДОЛЕНИЯ БОЛЬШИХ РАССТОЯНИЙ.</h6>
            <Text size="mini" color="foreground">
              Отправка в течение 1–2 рабочих дней. На все товары распространяется наша 30-дневная политика возврата, поэтому вы можете с уверенностью выбрать подходящий размер.
            </Text>
          </div>
        </div>

        <Checkout
          cart={cart}
          showProducts
          onCheckout={() => navigate(ROUTES.ORDER)}
          deliveryPrice={isFreeDelivery ? 0 : DELIVERY_PRICE}
        />
      </div>
    </div>
  )
}