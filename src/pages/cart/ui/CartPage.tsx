import { CartProductTable, useCart } from "@/entities/cart"
import { CustomLink, SepparatorLine, Text } from "@/shared/ui"
import './CartPage.css'
import { ROUTES } from "@/shared/constans"
import { CartOrder } from "@/widgets/cart-order"

export const CartPage = () => {
  const { cart, removeCartItem, cartLength, cartAmount, chengeCartItem } = useCart()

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
      <SepparatorLine />
      <div className="cart-page__content">
        <CartProductTable cart={cart} removeCartItem={removeCartItem} changeCartItem={chengeCartItem} />
        <CartOrder cartLength={cartLength} cartAmount={cartAmount} />
      </div>
    </div>
  )
}