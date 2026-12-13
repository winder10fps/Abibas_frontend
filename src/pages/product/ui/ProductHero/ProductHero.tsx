import type { Product } from '@/entities/product'
import { Text } from '@/shared/ui'
import './ProductHero.css'

type ProductHeroProps = {
  product: Product
}

export const ProductHero = ({ product }: ProductHeroProps) => {
  return (
    <div className='product-hero'>
      <Text color="accent" size="mini">{product.shortDescription}</Text>
      <span className="product-hero__title">{product.title}</span>
      <div className="product-hero__price-rating">
        <h4>{product.price.toLocaleString()} ₽</h4>
        <Text size="mini" color="foreground">
          {'★'.repeat(Math.round(product.averageRating))} {(product.averageRating.toFixed(1))}
        </Text>
      </div>
      <Text color="foreground" size="big">{product.description}</Text>
    </div>
  )
}