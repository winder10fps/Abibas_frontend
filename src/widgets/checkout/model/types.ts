import type { CartItem } from "@/entities/cart"

export type DeliveryType = 'Standart' | 'Quick'

export type CheckoutDelivery = {
  deliveryType: DeliveryType
  price: number
}

export type CheckoutType = {
  cartItems: CartItem[]
  cartTotalPrice: number
  deliveryTypes: CheckoutDelivery[]
}