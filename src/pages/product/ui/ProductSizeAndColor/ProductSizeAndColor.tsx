import { ProductColorRound, type Product, type ProductSize } from '@/entities/product'
import { CustomLink, SizeSelector, Text } from '@/shared/ui'
import { ROUTES } from '@/shared/constans'
import './ProductSizeAndColor.css'

type ProductSizeAndColorProps = {
  product: Product
  value: ProductSize | null
  onChange: (size: ProductSize) => void
}


export const ProductSizeAndColor = ({
  product,
  value,
  onChange
}: ProductSizeAndColorProps) => {
  const sizes: ProductSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

  return (
    <div className='product__size-and-color'>
      <div className='product__color'>
        <Text>Цвет — {product.color}</Text>
        <ProductColorRound size='big' color={product.color} />
      </div>
      <div className="product__sizes">
        <div className="product__sizes-top">
          <Text>Размеры</Text>
          <CustomLink color='accent' size='mini' to={ROUTES.SIZES}>
            Таблица размеров →
          </CustomLink>
        </div>
        <div className='product__size-selectors'>
          {
            sizes.map((el) => (
              <SizeSelector
                key={el}
                size={el}
                disabled={!product.sizes.includes(el)}
                checked={value === el}
                onChange={() => onChange(el)}
              />
            ))
          }
        </div>
        <Text color='foreground' size='mini'>
          Размер соответствует стандартному. Предназначено для многослойной одежды. Некоторые размеры в настоящее время могут быть недоступны.
        </Text>
      </div>
    </div>
  )
}