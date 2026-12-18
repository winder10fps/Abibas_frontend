import { api } from "@/shared/api"
import type { CheckoutType } from "../model/types"

type CheckoutResponse = {
  message: string
  summary: CheckoutType
}

export const getCheckout = async (): Promise<CheckoutResponse> => {
  const response = await api.get('/checkout/summary')
  return response.data
}