import type { ProductColor, ProductSize } from "@/entities/product"
import { api } from "@/shared/api"

type AddProductToCartRequest = {
  productId: number,
  quantity: number,
  size: ProductSize,
  color: ProductColor
}

type AddProductToCartResponse = {
  message: string
}

export const addProductToCartRequest = async (
  data: AddProductToCartRequest
): Promise<AddProductToCartResponse> => {
  const response = await api.post('/cart/add_item', data)
  return response.data
}


