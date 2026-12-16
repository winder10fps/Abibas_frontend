import { api } from "@/shared/api"

type RemoveFromCartResponse = {
  massage: string
}

export const removeFromCart = async (
  catrItemId: number
): Promise<RemoveFromCartResponse> => {
  const response = await api.delete(`/cart/remove_item/${catrItemId}`)
  
  return response.data
}