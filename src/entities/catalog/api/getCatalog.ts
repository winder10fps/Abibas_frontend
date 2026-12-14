import { api } from "@/shared/api";
import type { CatalogData, CatalogFiltersValues } from "../model/types";
import { CATALOG_PAGE_SIZE } from "@/shared/constans";


export const getCatalog = async (
  filters: CatalogFiltersValues,
  page = 1,
  search = '',
  pageSize = CATALOG_PAGE_SIZE
): Promise<CatalogData> => {
  const { data } = await api.get('/catalog', {
    params: {
      Page: page,
      Size: pageSize,
      Search: search,
      CurrentCategory: filters.category,
      CurrentType: filters.type,
      CurrentSize: filters.size,
      MinPrice: filters.minPrice,
      MaxPrice: filters.maxPrice
    }
  })
  return data
}