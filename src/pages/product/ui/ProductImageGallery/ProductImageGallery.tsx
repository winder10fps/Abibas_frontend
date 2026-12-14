import type { Product } from '@/entities/product'
import './ProductImageGallery.css'
import { Badge, Text } from '@/shared/ui'
import { useState } from 'react'

type ProductImageGalleryProps = {
  product: Product,
}

export const ProductImageGallery = ({ product }: ProductImageGalleryProps) => {
  const [firstImage, setFirstImage] = useState(product?.images[0] ?? null)
  const [secondImage, setSecondImage] = useState(product?.images[1] ?? null)
  const [thirdImage, setThirdImage] = useState(product?.images[2] ?? null)

  const handleNextClick = () => {
    setFirstImage(secondImage)
    setSecondImage(thirdImage)
    setThirdImage(firstImage)
  }

  const handlePrevClick = () => {
    setFirstImage(thirdImage)
    setThirdImage(secondImage)
    setSecondImage(firstImage)
  }

  return (
    <div className='product-images'>
      <div className='product-images__top'>
        <img src={firstImage?.url} alt="" />
        <Text size='mini' className='product-images__top-caption'>
          0{firstImage?.sortOrder} / {firstImage?.caption.toUpperCase()}
        </Text>
        <Badge textSize='mini'>{product.productTags}</Badge>
        <div className="product-images__controls">
          <button className='product-images__control prev' onClick={handleNextClick}>
            <img src="/icons/right.svg" alt="→" />
          </button>
          <button className='product-images__control' onClick={handlePrevClick}>
            <img src="/icons/right.svg" alt="←" />
          </button>
        </div>
      </div>
      <div className="product-images__bottom">
        <div className="product-images__bottom-item">
          <img src={secondImage?.url} alt="" />
          <Text size='micro' color='foreground'>
            0{secondImage?.sortOrder} / {secondImage?.caption.toUpperCase()}
          </Text>
        </div>
        <div className="product-images__bottom-item">
          <img src={thirdImage?.url} alt="" />
          <Text size='micro' color='foreground'>
            0{thirdImage?.sortOrder} / {thirdImage?.caption.toUpperCase()}
          </Text>
        </div>
      </div>
    </div>
  )
}