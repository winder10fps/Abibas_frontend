import { useCatalog, type CatalogFiltersValues } from "@/entities/catalog"
import { ProductCard } from "@/entities/product"
import { Text } from "@/shared/ui"
import './FeaturedProducts.css'

const featuredFirlers: CatalogFiltersValues = {
  category: 'AllClothes',
  minPrice: 0,
  maxPrice: 20000,
  size: null,
  type: null
}

const featuresPageSize = 4

export const FeaturedProducts = () => {
  const { catalog } = useCatalog(featuredFirlers, '', 1, featuresPageSize)

  if (!catalog) return

  return (
    <section className="featured-products" >
      <Text size="mini" color="accent">02 / ПОВСЕДНЕВНЫЙ АРСЕНАЛ</Text>
      <h2>ПРОВЕРЕНО В ДВИЖЕНИИ.</h2>
      <div className="featured-products__cards">
        {
          catalog?.catalogDto.map((product) => (
            <ProductCard product={product} />
          ))
        }
      </div>
    </section>
  )
}