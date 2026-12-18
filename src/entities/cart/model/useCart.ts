import { useEffect, useState } from "react"
import type { Cart } from "./types"
import { getCart } from "../api/getCart"
import { removeFromCart } from "../api/removeFromCart"
import { changeCartItem } from "../api/changeCartItem"
import { isAxiosError } from "axios"
import { addItemToCart, type AddCartItemRequest } from "../api/addItemToCart"
import type { ProductSize } from "@/entities/product"

export const useCart = () => {
  const [cart, setCart] = useState<Cart | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isErrored, setIsErrored] = useState(false)

  useEffect(() => {
    let isCancelled = false

    const fetchCart = async () => {
      setIsLoading(true)
      setIsErrored(false)

      try {
        const data = await getCart()

        if (data && !isCancelled)
          setCart(data.cartResponse)
      }
      catch (httpError) {
        if (!isCancelled) {
          if (isAxiosError(httpError))
            if (httpError.status === 404) {
              setCart({ cartItems: [] })
              return
            }
            else {
              setIsErrored(true)
              console.error(httpError);
            }
        }
      }
      finally {
        if (!isCancelled)
          setIsLoading(false)
      }
    }

    fetchCart()

    return () => {
      isCancelled = true
    }
  }, [])


  const removeCartItem = async (id: number) => {
    setIsLoading(true)

    try {
      await removeFromCart(id)

      setCart(prev => {
        if (!prev) return prev

        return {
          ...prev,
          cartItems: prev?.cartItems
            .filter(item => item.cartItemId !== id)
        }
      })
    }
    catch {
      alert('Ошибка при удалении товара из корзины, попробуйте еще раз')
    }
    finally {
      setIsLoading(false)
    }
  }


  const chengeCartItem = async (cartItemId: number, newQuantity: number) => {
    try {
      await changeCartItem(cartItemId, newQuantity)

      setCart(prev => {
        if (!prev) return prev

        return {
          cartItems: prev.cartItems.map(item =>
            item.cartItemId === cartItemId
              ? { ...item, quantity: newQuantity }
              : item
          )
        }
      })
    }
    catch (httpError) {
      if (isAxiosError(httpError)) {
        if (httpError.status === 400)
          alert(httpError.response?.data)
      }
      else {
        alert('Ошибка изменения количества товара')
      }
    }
  }


  const addCartItem = async (addData: AddCartItemRequest) => {
    try {
      const response = await addItemToCart(addData)

      if (response.message) {
        const updatedCart = await getCart()
        setCart(updatedCart.cartResponse)

        return { success: true }
      }
    }
    catch (httpError) {
      if (isAxiosError(httpError)) {
        alert(httpError.response?.data)
      }
      else {
        alert('Не удалось добавитьп родукт в корзину')
      }
    }
  }


  const getProductInCart = (
    productId: number,
    productSize: ProductSize
  ) => {
    return cart?.cartItems.find(item =>
      item.productItemId === productId &&
      item.selectedSize === productSize
    )
  }


  const getCartAmount = () => {
    let amount = 0;

    cart?.cartItems.forEach(el => {
      amount += el.price * el.quantity
    });

    return amount
  }


  const isFreeDelivery = cart?.cartItems.every(item => item.isFreeShipping)


  return {
    cart,
    isLoading,
    isErrored,
    cartLength: cart?.cartItems.length ?? 0,
    cartAmount: getCartAmount(),
    removeCartItem,
    chengeCartItem,
    addCartItem,
    getProductInCart,
    isFreeDelivery
  }
}