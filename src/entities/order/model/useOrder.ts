import { useEffect, useState } from "react"
import { getAllOrders } from "../api/getAllOrders"
import { isAxiosError } from "axios"
import type { Order, OrderUserInfo } from "./types"
import { removeOrderById } from "../api/removeOrderById"
import { createOrder } from "../api/createOrder"


type CreateOrderResult = {
  success: true
  message: string
  orderId: number
} | {
  success: false
  errorMessage: string
}


export const useOrder = () => {
  const [orders, setOrders] = useState<Order[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isErrored, setIsErrored] = useState(false)

  useEffect(() => {
    let isCancelled = false
    const fetchOrders = async () => {
      setIsLoading(true)
      setIsErrored(false)

      try {
        const data = await getAllOrders()

        if (data && !isCancelled)
          setOrders(data)
      }
      catch (httpError) {
        if (!isCancelled) {
          if (isAxiosError(httpError))
            if (httpError.status === 404) {
              return
            }
            else {
              setIsErrored(true)
              console.error(httpError);
            }
        }
      }
      finally {
        if (!isCancelled)
          setIsLoading(false)
      }
    }

    fetchOrders()

    return () => {
      isCancelled = true
    }
  }, [])


  const removeOrder = async (id: number) => {
    setIsLoading(true)

    try {
      await removeOrderById(id)
      setOrders(prev => prev.filter(item => item.id !== id))
    }

    catch {
      alert('Ошибка при отмене заказа, попробуйте еще раз')
    }
    finally {
      setIsLoading(false)
    }
  }


  const createNewOrder = async (
    orderFields: OrderUserInfo
  ): Promise<CreateOrderResult> => {
    setIsLoading(true)

    try {
      const response = await createOrder(orderFields)
      return {
        success: true,
        message: response.message,
        orderId: response.orderId
      }
    }
    catch (error) {
      if (isAxiosError(error))
        if (error.status === 400)
          return {
            success: false,
            errorMessage: 'Ошибка создания заказа, повторите еще раз.'
          }

      return {
        success: false,
        errorMessage: 'Ошибка создания заказа'
      }
    }
    finally {
      setIsLoading(false)
    }
  }


  return {
    orders,
    isLoading,
    isErrored,
    removeOrder,
    createNewOrder
  }
}