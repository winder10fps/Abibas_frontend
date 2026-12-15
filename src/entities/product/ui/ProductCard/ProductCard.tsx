import type { CatalogProductDTO } from "@/entities/catalog"
import './ProductCard.css'
import { Button, Text } from "@/shared/ui"
import { ProductColorRound } from "../ProductColorRound/ProductColorRound"
import { useNavigate } from "react-router-dom"


type ProductCardProps = {
  product: CatalogProductDTO
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const navigate = useNavigate()

  const goToProductPage = () => {
    navigate(`/product/${product.id}`)
  }

  return (
    <div className="product-card" onClick={goToProductPage}>
      <div className="product-card__image">
        <img
          src={product.imageURL}
          alt="preview"
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = '/images/tshirt.png'
          }}
        />
      </div>
      <div className="product-card__top">
        <h5>{product.title}</h5>
        <Text size="big">{product.price.toLocaleString()} ₽</Text>
      </div>
      <Text color="foreground">{product.shortDescription}</Text>
      <div className="product-card__bottom">
        <div className="product-card__bottom-color">
          <ProductColorRound size="small" color={product.colorItem} />
          <Text color="foreground">{product.colorItem}</Text>
        </div>
        <Button type="button" variant="secondary">подробнее</Button>
      </div>
    </div>
  )
}