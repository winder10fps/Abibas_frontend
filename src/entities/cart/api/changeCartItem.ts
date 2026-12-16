import { api } from "@/shared/api";

type ChangeCartItemsRequest = {
  quantityChanges: [
    {
      cartItemId: number,
      newQuantity: number
    }
  ]
}

type ChangeCartItemsResponse = {
  message: string,
}

export const changeCartItem = async (
  cartItemId: number,
  newQuantity: number
): Promise<ChangeCartItemsResponse> => {
  const data: ChangeCartItemsRequest = {
    quantityChanges: [
      {
        cartItemId: cartItemId,
        newQuantity: newQuantity
      }
    ]
  }

  const response = await api.patch('/cart/update_cart', data)
  console.log(response.data);
  
  return response.data
}