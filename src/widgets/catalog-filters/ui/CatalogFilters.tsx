import {
  Button,
  Radio,
  RadioText,
  RangeSlider,
  SepparatorLine,
  SizeSelector
} from '@/shared/ui'

import './CatalogFilters.css'
import { useState, type SubmitEvent } from 'react'
import type { ProductSize } from '@/entities/product'
import type { CatalogFiltersValues } from '@/entities/catalog'

type CatalogFiltersProps = {
  onApply: (filters: CatalogFiltersValues) => void
}

const sizes: ProductSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

const initialPrice = { min: 0, max: 20000 }


export const CatalogFilters = ({ onApply }: CatalogFiltersProps) => {
  const [category, setCategory] = useState('AllClothes')
  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null)
  const [priceRange, setPriceRange] = useState(initialPrice)
  const [type, setType] = useState<string | null>(null)

  const resetForm = () => {
    setCategory('AllClothes')
    setSelectedSize(null)
    setPriceRange(initialPrice)
    setType(null)
  }

  const submitFilters = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()

    onApply({
      category,
      size: selectedSize,
      minPrice: priceRange.min,
      maxPrice: priceRange.max,
      type
    })
    scrollTo({ 'top': 80, "behavior": 'smooth' })
  }

  return (
    <form className="catalog-filters" onSubmit={submitFilters}>
      <div className="catalog-filters__top">
        <img src="/icons/filter.svg" alt="" />
        <h5>Фильтры</h5>

        <Button
          type="button"
          variant="text"
          onClick={() => {
            resetForm()
            onApply({
              category: 'AllClothes',
              size: null,
              minPrice: initialPrice.min,
              maxPrice: initialPrice.max,
              type: null
            })
          }}
        >
          Сбросить
        </Button>
      </div>

      <SepparatorLine />

      <div>
        <h6>Категория</h6>

        <div className="catalog-filters__categories">
          <RadioText
            name="category"
            value="All"
            checked={category === 'AllClothes'}
            onChange={() => setCategory('AllClothes')}
            label="Вся одежда"
          />

          <RadioText
            name="category"
            value="Top"
            checked={category === 'Outerwear'}
            onChange={() => setCategory('Outerwear')}
            label="Верх"
          />

          <RadioText
            name="category"
            value="Shorts"
            checked={category === 'ShortsAndTights'}
            onChange={() => setCategory('ShortsAndTights')}
            label="Шорты и колготки"
          />

          <RadioText
            name="category"
            value="Accessories"
            checked={category === 'Accessories'}
            onChange={() => setCategory('Accessories')}
            label="Аксессуары"
          />
        </div>
      </div>

      <SepparatorLine />

      <div>
        <h6>Размер</h6>

        <div className="catalog-filters__sizes">
          {sizes.map(size => (
            <SizeSelector
              key={size}
              size={size}
              checked={selectedSize === size}
              onChange={() => {
                setSelectedSize(prev => prev === size ? null : size)
              }}
            />
          ))}
        </div>
      </div>

      <SepparatorLine />

      <div>
        <h6>Ценовой диапазон</h6>

        <RangeSlider
          className="catalog-filters__price"
          min={priceRange.min}
          max={priceRange.max}
          step={500}
          onChange={setPriceRange}
        />
      </div>

      <SepparatorLine />

      <div>
        <h6>Тип</h6>

        <div className="catalog-filters__types">
          <Radio
            name="type"
            value="Running"
            label="Бег"
            checked={type === 'Running'}
            onChange={() => setType('Running')}
          />

          <Radio
            name="type"
            value="Daily"
            label="Повседневная"
            checked={type === 'Daily'}
            onChange={() => setType('Daily')}
          />

          <Radio
            name="type"
            value="Thermo"
            label="Термо"
            checked={type === 'Thermo'}
            onChange={() => setType('Thermo')}
          />
        </div>
      </div>

      <SepparatorLine />

      <Button type="submit" variant="secondary">
        ПРИМЕНИТЬ
      </Button>
    </form>
  )
}