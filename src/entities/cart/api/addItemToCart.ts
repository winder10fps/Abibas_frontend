import type { ProductColor, ProductSize } from "@/entities/product";
import { api } from "@/shared/api";

export type AddCartItemRequest = {
  productItemId: number
  quantity: number
  size: ProductSize
  color: ProductColor
}

type AddCartItemResponse = {
  message: string,
}

export const addItemToCart = async (data: AddCartItemRequest): Promise<AddCartItemResponse> => {
  console.log(data);
  const response = await api.post('/cart/add_item', data)



  return response.data
}