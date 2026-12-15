import { api } from "@/shared/api";
import type { Cart } from "../model/types";

type GetCartResponse = {
  message: string,
  cartResponse: Cart
}

export const getCart = async (): Promise<GetCartResponse> => {
  const response = await api.get('/cart/get_cart')
  console.log(response.data);
  return response.data
}