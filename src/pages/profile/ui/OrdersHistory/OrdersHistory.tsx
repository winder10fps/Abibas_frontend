import { OrderCard } from "@/entities/order"
import { useOrder } from "@/entities/order/model/useOrder"
import './OrdersHistory.css'

export const OrdersHistory = () => {
    const { orders, isLoading, isErrored, removeOrder } = useOrder()

    if (isLoading) {
        return <h5>Загрузка...</h5>
    }

    if (isErrored) {
        return <h5>Ошибка загрузки</h5>
    }

    if (!orders) {
        return <h5>Нет истории заказов</h5>
    }


    return (
        <section className="order-history">
            <h4>ИСТОРИЯ ЗАКАЗОВ</h4>
            <div className="order-history__cards">
                {
                    orders.map((item) => (
                        <OrderCard
                            order={item}
                            onRemoveOrder={removeOrder}
                        />
                    ))
                }
            </div>
        </section>
    )
}