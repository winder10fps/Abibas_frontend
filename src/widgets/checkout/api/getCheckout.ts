import { api } from "@/shared/api"
import type { Checkout } from "../model/types"

type CheckoutResponse = {
  message: string
  summary: Checkout
}

export const getCheckout = async (): Promise<CheckoutResponse> => {
  const response = await api.get('/checkout/summary')
  return response.data
}