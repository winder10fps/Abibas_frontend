import { NotFoundPage } from "@/pages/not-found"
import { useParams } from "react-router-dom"
import { useProduct } from "../model/useProduct"
import './ProductPage.css'
import { CustomLink, SepparatorLine, Text } from "@/shared/ui"
import { ProductHero } from "./ProductHero/ProductHero"
import { ProductSizeAndColor } from "./ProductSizeAndColor/ProductSizeAndColor"
import type { Product, ProductSize } from "@/entities/product"
import { useState } from "react"
import { AddProductToCart } from "@/features/add-to-cart"
import { ProductImageGallery } from "./ProductImageGallery/ProductImageGallery"
import { ProductTechDetails } from "./ProductTechDetails/ProductTechDetails"
import { ROUTES } from "@/shared/constans"


export const ProductPage = () => {
  const { id } = useParams<{ id: string }>()
  const { product, isLoading, isNotFound } = useProduct(id)

  if (isLoading) return <div>loading</div>
  if (isNotFound || !product) return <NotFoundPage />

  return (
    <ProductPageContent key={product.id} product={product} />
  )
}


const ProductPageContent = ({ product }: { product: Product }) => {
  const [selectedSize, setSelectedSize] = useState<ProductSize>(product.sizes[0])

  return (
    <div className="page">
      <Text color="foreground" size="mini" className="product-page__nav">
        <CustomLink size="mini" to={ROUTES.CATALOG}>Каталог / </CustomLink>
        {product.title}
      </Text>
      <div className="product-page__info">
        <ProductImageGallery product={product} />
        <div className="product-page__content">
          <div className="product-page__left" />
          <div className="product-page__information">
            <ProductHero product={product} />
            <SepparatorLine />
            <ProductSizeAndColor
              product={product}
              value={selectedSize}
              onChange={setSelectedSize}
            />
            <AddProductToCart selectedSize={selectedSize!} product={product} />
            <ProductTechDetails productTechDetails={product.technicalDetails} />
          </div>
        </div>
      </div>
    </div>
  )
}