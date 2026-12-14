import type { CatalogData } from "@/entities/catalog"
import { Text } from "@/shared/ui"
import './ProductGallery.css'
import { ProductCard } from "@/entities/product"

type ProductGalleryProps = {
  catalog: CatalogData | null
  isLoading: boolean
}

export const ProductGallery = ({ catalog, isLoading }: ProductGalleryProps) => {
  if (isLoading) {
    return <h3>Загрузка...</h3>
  }

  if (!catalog) {
    return <h3>Ошибка загрузки каталога</h3>
  }

  return (
    <div className="product-gallery">
      <Text className="product-gallery__showed" color="foreground">
        Показано вещей: {catalog?.countItems}
      </Text>
      {
        catalog?.countItems && catalog.countItems > 0 ?
          <div className="product-gallery__cards">
            {
              catalog?.catalogDto?.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))
            }
          </div>
          :
          <h4>Ничего не найдено</h4>
      }
    </div>
  )
}