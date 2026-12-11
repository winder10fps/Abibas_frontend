import type { ProductColor } from '../../model/types'
import './ProductColorRound.css'

type ProductColorRoundProps = {
  color: ProductColor
}

export const ProductColorRound = ({ color }: ProductColorRoundProps) => {
  return (
    <div className={`product__color-round ${color.toLowerCase()}`} />
  )
}