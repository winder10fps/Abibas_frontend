import { api } from "@/shared/api";
import type { CatalogData, CatalogFiltersValues } from "../model/types";


export const getCatalog = async (
  filters: CatalogFiltersValues,
  page = 1,
  search = ''
): Promise<CatalogData> => {
  console.log('ddd');

  const { data } = await api.get('/catalog', {
    params: {
      Page: page,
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