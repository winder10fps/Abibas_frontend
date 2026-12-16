import { api } from "@/shared/api"
import type { Product } from "../model/types"


export const getProductById = async (id: string): Promise<Product> => {
  const response = await api.get(`/product/get_product/${id}`)

  return response.data.data
}