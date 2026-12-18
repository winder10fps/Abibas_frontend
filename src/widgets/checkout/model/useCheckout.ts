import { useEffect, useState } from "react"
import type { CheckoutType } from "./types"
import { getCheckout } from "../api/getCheckout"
import { isAxiosError } from "axios"
import type { Cart } from "@/entities/cart"

export const useCheckout = (cart: Cart | null) => {
  const [checkout, setCheckout] = useState<CheckoutType | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isErrored, setIsErrored] = useState(false)

  useEffect(() => {
    let isCancelled = false

    const fetchCheckout = async () => {
      setIsLoading(true)
      setIsErrored(false)

      try {
        const data = await getCheckout()

        if (data && !isCancelled)
          setCheckout(data.summary)
      }
      catch (httpError) {
        if (!isCancelled) {
          if (isAxiosError(httpError))
            if (httpError.status === 400) {
              setCheckout(null)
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

    fetchCheckout()

    return () => {
      isCancelled = true
    }
  }, [cart])


  return {
    checkout,
    isLoading,
    isErrored,
    cartLength: checkout?.cartItems.length ?? 0,
    cartTotal: checkout?.cartTotalPrice ?? 0
  }
}