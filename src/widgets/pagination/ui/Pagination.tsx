import { Text } from '@/shared/ui'
import './Pagination.css'
import { CATALOG_PAGE_SIZE } from '@/shared/constans'

type PaginationProps = {
  page: number,
  onApply: (newPage: number) => void
  catalogLength: number
}

export const Pagination = ({
  page,
  catalogLength,
  onApply
}: PaginationProps) => {
  if (catalogLength < 1) return
  console.log(catalogLength)
  const handleNextClick = () => {
    onApply(page + 1)
    scrollTo({ 'top': 80, "behavior": 'smooth' })
  }

  const handlePrevClick = () => {
    onApply(page - 1)
    scrollTo({ 'top': 80, "behavior": 'smooth' })
  }

  return (
    <div className="pagination">
      <button onClick={handlePrevClick} disabled={page < 2}>
        <Text color='foreground'>←</Text>
      </button>
      <Text color='light'>{page}</Text>
      <button onClick={handleNextClick} disabled={catalogLength < CATALOG_PAGE_SIZE}>
        <Text color='foreground'>→</Text>
      </button>
    </div>
  )
}