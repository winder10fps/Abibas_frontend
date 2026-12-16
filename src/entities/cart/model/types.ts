import type { Product, ProductColor, ProductSize } from "@/entities/product"

export type CartItem = {
  userItemId: number,
  cartItemId: number,
  productItemId: number,
  title: string,
  price: number,
  quantity: number,
  stockQuantity: number
  selectedSize: ProductSize,
  selectedColor: ProductColor,
  imageUrl: string,
  inStock: boolean,
  isFreeShipping: boolean
  productItem: Product | null
}

export type Cart = {
  cartItems: CartItem[]
}