import { SepparatorLine, Text } from '@/shared/ui'
import './CatalogPage.css'
import { CatalogFilters } from '@/widgets/catalog-filters'
import { useCatalog, type CatalogFiltersValues } from '@/entities/catalog'
import { useState } from 'react'
import { ProductGallery } from '@/widgets/product-gallery'
import { useSearch } from '@/features/search'
import { Pagination } from '@/widgets/pagination'

const initialFilters: CatalogFiltersValues = {
  category: 'AllClothes',
  size: null,
  minPrice: 0,
  maxPrice: 20000,
  type: null
}


export const CatalogPage = () => {
  const { search } = useSearch()

  const [filters, setFilters] = useState(initialFilters)

  const criteria = JSON.stringify({ filters, search })

  const [pageState, setPageState] = useState({
    criteria,
    page: 1
  })

  const page = pageState.criteria === criteria
    ? pageState.page
    : 1

  const handlePageChange = (newPage: number) => {
    setPageState({
      criteria,
      page: newPage
    })
  }


  const { catalog, isLoading } = useCatalog(filters, search, page)

  if (!catalog) {
    return (
      <div className='page'>
        <h3>Ошибка загрузки.</h3>
      </div>
    )
  }

  return (
    <div className="page catalog-page">
      <div className='catalog__top'>
        <Text color='accent' size='mini'>ЗАРЯЖЕНО НА РЕЗУЛЬТАТ</Text>
        <Text className='page-heading'>ВСЁ СНАРЯЖЕНИЕ. БЕЗ ЛИШНЕГО.</Text>
        <div className='catalog__text-line'>
          <Text size='big' color='foreground'>Специально разработанные спортивные вещи. От первого километра до последнего повторения.</Text>
          <Text size='mini' color='foreground'>КОЛЛЕКЦИЯ 026 /  ТОВАРОВ</Text>
        </div>
      </div>
      <SepparatorLine />
      <div className='catalog__bottom'>
        <CatalogFilters onApply={setFilters} />
        <div className='catalog__bottom-right'>
          <ProductGallery catalog={catalog} isLoading={isLoading} />
          <Pagination
            onApply={handlePageChange}
            page={page}
            catalogLength={catalog.catalogDto.length}
          />
        </div>
      </div>
    </div>
  )
}