import { SepparatorLine, Text } from '@/shared/ui'
import './CatalogPage.css'
import { CatalogFilters } from '@/widgets/catalog-filters'
import { useCatalog, type CatalogFiltersValues } from '@/entities/catalog'
import { useState } from 'react'
import { ProductGallery } from '@/widgets/product-gallery'
import { useSearch } from '@/features/search'

const initialFilters: CatalogFiltersValues = {
  category: 'AllClothes',
  size: null,
  minPrice: 0,
  maxPrice: 20000,
  type: null
}

export const CatalogPage = () => {
  const [filters, setFilters] = useState(initialFilters)

  const { search } = useSearch()

  const { catalog, isLoading } = useCatalog(filters, search)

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
        <ProductGallery catalog={catalog} isLoading={isLoading} />
      </div>
    </div>
  )
}