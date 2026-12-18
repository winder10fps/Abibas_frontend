import type { Product, ProductSize } from '@/entities/product'
import { Button, Stepper, Text } from '@/shared/ui'
import './AddProductToCart.css'
import { useCart } from '@/entities/cart'

type AddProductToCartProps = {
  selectedSize: ProductSize,
  product: Product
}

export const AddProductToCart = ({ selectedSize, product }: AddProductToCartProps) => {
  const { addCartItem, getProductInCart, chengeCartItem, removeCartItem } = useCart()

  const productInCart = getProductInCart(product.id, selectedSize)

  const addButtonClick = async () => {
    try {
      await addCartItem({
        productItemId: product.id,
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
        {!productInCart ?
          <>
            <Button
              type='button'
              variant='primary'
              className='add-product-to-cart__button'
              onClick={addButtonClick}
              disabled={product.stockQuantity < 1}

            >
              ДОБАВИТЬ В КОРЗИНУ — {product.price} ₽
            </Button>
          </>
          :
          <>
            <Stepper
              quantity={productInCart.quantity}
              className='add-product-to-cart__stepper'
              minQuantity={0}
              maxQuantity={productInCart.stockQuantity}
              onIncrease={() =>
                chengeCartItem(productInCart.cartItemId, productInCart.quantity + 1)
              }
              onDecrease={() => {
                if (productInCart.quantity - 1 === 0) {
                  removeCartItem(productInCart.cartItemId)
                }
                else {
                  chengeCartItem(productInCart.cartItemId, productInCart.quantity - 1)
                }
              }
              }
            />
            <div className='add-product-to-cart__text'>
              В КОРЗИНЕ — {productInCart.price * productInCart.quantity} ₽
            </div>
          </>
        }
      </div>

      {product.stockQuantity > 0 ?
        <Text color='foreground' size='mini'>
          В НАЛИЧИИ
          {product.isFreeShipping && ' / Бесплатная доставка и возврат в течение 30 дней'}
        </Text>
        :
        <Text color='foreground' size='mini'>НЕТ В НАЛИЧИИ</Text>
      }

    </div>
  )
}