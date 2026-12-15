import { api } from "@/shared/api"
import type { Product } from "../model/types"

type GetProductByIDResponse = {
  message: string,
  data: Product[]
}

export const getProductById = async (id: string): Promise<GetProductByIDResponse> => {
  const response = await api.get(`/product/get_product/${id}`)

  return response.data.data
}