import { useCart } from "@/entities/cart"
import { CustomLink, Text } from "@/shared/ui"
import './CartPage.css'
import { ROUTES } from "@/shared/constans"

export const CartPage = () => {
  const { cartLength } = useCart()

  return (
    <div className="cart-page page">
      <div className="cart-page__heading">
        <Text size="mini" color="accent">ГОТОВ, КОГДА БУДЕШЬ ГОТОВ</Text>
        <Text className="page-heading">Корзина / {cartLength}</Text>
      </div>
      <CustomLink
        to={ROUTES.CATALOG}
        color="light"
        className="cart-page__catalog-link"
      >
        ← Продолжить покупки
      </CustomLink>
    </div>
  )
}