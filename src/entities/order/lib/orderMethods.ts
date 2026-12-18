import type { OrderProduct } from "../model/types";

export const getOrderPrice = (products: OrderProduct[]): string => {
  let totalPrice = 0
  products.forEach(item => totalPrice += item.price)

  return `${totalPrice.toLocaleString()} ₽`
}


export const getFirstItemInfo = (products: OrderProduct[]) => {
  if (products.length < 1) return 'Нет товаров'
  const firstProduct = products[0]
  return `${firstProduct.title} 
          / ${firstProduct.selectedColor} 
          / ${firstProduct.selectedSize} 
          / ${firstProduct.quantity} шт`
}
