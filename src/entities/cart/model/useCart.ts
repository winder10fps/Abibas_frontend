import { useEffect, useState } from "react"
import type { Cart } from "./types"
import { getCart } from "../api/getCart"

export const useCart = (

) => {
  const [cart, setCart] = useState<Cart | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isErrored, setIsErrored] = useState(false)

  useEffect(() => {
    let isCancelled = false

    const fetchCart = async () => {
      setIsLoading(true)
      setIsErrored(false)

      try {
        const data = await getCart()

        if (data && !isCancelled)
          setCart(data.cartResponse)
      }
      catch (error) {
        if (!isCancelled) {
          setIsErrored(true)
          console.error(error);
        }
      }
      finally {
        if (!isCancelled)
          setIsLoading(false)
      }
    }

    fetchCart()

    return () => {
      isCancelled = true
    }
  }, [])

  const getCartAmount = () => {
    let amount = 0;

    cart?.cartItems.forEach(el => {
      amount += el.price
    });

    return amount
  }


  return {
    cart,
    isLoading,
    isErrored,
    cartLength: cart?.cartItems.length ?? 0,
    cartAmount: getCartAmount()
  }
}