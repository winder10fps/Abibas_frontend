import { api } from "@/shared/api";
import type { OrderUserInfo } from "../model/types";


type CreateOrderResponse = {
  message: string,
  orderId: number
}


export const createOrder = async (
  data: OrderUserInfo
): Promise<CreateOrderResponse> => {
  const response = await api.post('/order/create_order', data)
  return response.data
}