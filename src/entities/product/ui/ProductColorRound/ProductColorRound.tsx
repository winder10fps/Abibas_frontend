import type { ProductColor } from '../../model/types'
import './ProductColorRound.css'

type ProductColorRoundProps = {
  color: ProductColor
  size: 'big' | 'small'
}

export const ProductColorRound = ({ color, size }: ProductColorRoundProps) => {
  return (
    <div className={`product__color-round ${color.toLowerCase()} ${size}`} />
  )
}