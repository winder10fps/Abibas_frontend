import { Button, SepparatorLine, Text } from "@/shared/ui"
import './CartOrder.css'
import { useNavigate } from "react-router-dom"
import { ROUTES } from "@/shared/constans"

type CartOrderProps = {
    cartLength: number,
    cartAmount: number
}

export const CartOrder = ({ cartLength, cartAmount }: CartOrderProps) => {
    const navigate = useNavigate()

    return (
        <div className="cart-order-wrapper">
            <div className="cart-order">
                <div className="cart-order__row">
                    <h4>ЗАКАЗ</h4>
                    <Text size="mini" color="foreground">
                        ТОВАРЫ: {cartLength}
                    </Text>
                </div>
                <SepparatorLine />
                <div className="cart-order__row">
                    <Text color="foreground">Итого</Text>
                    <Text>{cartAmount.toLocaleString()} ₽</Text>
                </div>
                <div className="cart-order__row">
                    <Text color="foreground">Доставка</Text>
                    <Text>Бесплатно</Text>
                </div>
                <SepparatorLine />
                <div className="cart-order__row">
                    <h5>ИТОГО</h5>
                    <h3>{cartAmount.toLocaleString()} ₽</h3>
                </div>
                <Button
                    type="button"
                    variant="primary"
                    onClick={() => navigate(ROUTES.CHECKOUT)}
                    disabled={cartLength < 1}
                >
                    ОФОРМЛЕНИЕ ЗАКАЗА →
                </Button>
                <div className="cart-order__security">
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