import { api } from "@/shared/api";
import type { Order } from "../model/types";


export const getAllOrders = async (): Promise<Order[]> => {
  const response = await api.get('/order/get_all_orders')
  return response.data
}