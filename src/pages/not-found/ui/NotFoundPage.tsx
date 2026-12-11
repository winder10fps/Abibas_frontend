import { Button, Text } from '@/shared/ui'
import './NotFoundPage.css'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@/shared/constans'

export const NotFoundPage = () => {
  const navigate = useNavigate()

  return (
    <div className='not-found-page page'>
      <Text size='mini' color='accent'>НИЧЕГО НЕ НАЙДЕНО</Text>
      <span className='text404'>404</span>
      <h5>МЫ НЕ СМОГЛИ ПЕРЕВЕСТИ ЭТУ СТРАНИЦУ В РЕАЛЬНОСТЬ.</h5>
      <Text color='foreground'>Страница, которую вы ищете, перемещена или не существует.</Text>
      <Button
        variant='primary'
        type='button'
        onClick={() => navigate(ROUTES.HOME)}
      >
        НА ГЛАВНУЮ →
      </Button>
    </div>
  )
}