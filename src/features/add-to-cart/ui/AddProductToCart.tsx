import type { Product, ProductSize } from '@/entities/product'
import { Button, Stepper, Text } from '@/shared/ui'
import { useState } from 'react'
import './AddProductToCart.css'
import { addProductToCartRequest } from '../api/addProductToCartRequest'

type AddProductToCartProps = {
  selectedSize: ProductSize,
  product: Product
}

export const AddProductToCart = ({ selectedSize, product }: AddProductToCartProps) => {
  const [quantity, setQuentity] = useState(0)

  const addButtonClick = async () => {
    console.log(selectedSize, quantity, product.id);
    try {
      await addProductToCartRequest({
        productId: product.id,
        quantity: 1,
        size: selectedSize,
        color: product.color
      })
    }
    catch (error) {
      console.log(error);
    }
  }

  return (
    <div className='add-product-to-cart'>
      <div className="add-product-to-cart__top">
        {quantity < 1 ?
          <>
            <Button
              type='button'
              variant='primary'
              className='add-product-to-cart__button'
              onClick={addButtonClick}
            >
              ДОБАВИТЬ В КОРЗИНУ — {product.price} ₽
            </Button>
          </>
          :
          <>
            <Stepper
              quantity={quantity}
              className='add-product-to-cart__stepper'
              maxQuantity={10}
              onIncrease={() =>
                //updateCart
                setQuentity((prev) => prev + 1)
              }
              onDecrease={
                //updateCart
                () => setQuentity((prev) => prev - 1)
              }
            />
            <div className='add-product-to-cart__text'>
              В КОРЗИНЕ — {product.price * quantity} ₽
            </div>
          </>
        }
      </div>
      <Text color='foreground' size='mini'>
        В НАЛИЧИИ
        {product.isFreeShipping && ' / Бесплатная доставка'}
        {product.isFreeShippingAndReturns && ' / Бесплатный возврат в течение 30 дней'}
      </Text>
    </div>
  )
}