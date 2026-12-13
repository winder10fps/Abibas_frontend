import { api } from "@/shared/api";
import type { CatalogFiltersValues, CatalogProductDTO } from "../model/types";


type CatalogResponse = {
  catalogDTO: CatalogProductDTO[],
  countItems: number,
  totalPages: number,
  currentPage: number,
  pageSize: number
}


export const getCatalog = async (
  filters: CatalogFiltersValues,
  page = 1,
  search = ''
): Promise<CatalogResponse> => {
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