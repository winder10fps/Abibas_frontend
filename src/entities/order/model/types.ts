import type { ProductColor, ProductSize } from "@/entities/product"

export type OrderProduct = {
  productItemId: number
  title: string
  price: number
  quantity: number
  selectedSize: ProductSize
  selectedColor: ProductColor
  imageUrl: 'string'
}


export type OrderPayment = {
  last4: string
  brand: string
}


export type OrderStatus = 'InProgress' | 'Delivered'


export type Order = {
  id: number
  userItemId: number
  status: OrderStatus
  createdAt: string
  lines: OrderProduct[]
  payment: OrderPayment
}