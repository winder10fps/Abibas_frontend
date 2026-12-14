import type { ProductColor, ProductSize } from "@/entities/product"

export type CatalogFiltersValues = {
  category: string,
  type: string | null,
  size: ProductSize | null,
  minPrice: number,
  maxPrice: number
}


export type CatalogProductDTO = {
  id: number,
  title: string,
  shortDescription: string,
  price: number,
  imageURL: string,
  colorItem: ProductColor,
  tags: string[]
}


export type CatalogData = {
  catalogDto: CatalogProductDTO[],
  countItems: number,
  totalPages: number,
  currentPage: number,
  pageSize: number
}