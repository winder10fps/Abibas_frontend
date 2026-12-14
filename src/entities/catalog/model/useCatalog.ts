import { useEffect, useState } from "react";
import type { CatalogData, CatalogFiltersValues } from "./types";
import { getCatalog } from "../api/getCatalog";


export const useCatalog = (
  filters: CatalogFiltersValues,
  search: string = '',
  page: number = 1,
) => {
  const [catalog, setCatalog] = useState<CatalogData | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isErrored, setIsErrored] = useState(false)


  useEffect(() => {
    let isCancelled = false

    const fetchCatalog = async () => {
      setIsLoading(true)
      setIsErrored(false)

      try {
        const data = await getCatalog(filters, page, search)
        if (data && !isCancelled)
          setCatalog(data)
      }
      catch (error) {
        if (!isCancelled) {
          setIsErrored(true)
          console.error(error);
        }
      }
      finally {
        if (!isCancelled)
          setIsLoading(false)
      }
    }

    fetchCatalog()

    return () => {
      isCancelled = true
    }
  }, [filters, search, page])


  return {
    catalog,
    isLoading,
    isErrored
  }
}