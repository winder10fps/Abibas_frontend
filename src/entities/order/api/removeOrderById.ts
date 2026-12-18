import { api } from "@/shared/api"

type RemoveOrderResponse = {
  massage: string,
  orderId: number
}

export const removeOrderById = async (id: number): Promise<RemoveOrderResponse> => {
  const response = await api.delete(`/order/remove_order/${id}`)
  return response.data
}