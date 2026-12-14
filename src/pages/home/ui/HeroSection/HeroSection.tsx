import { ROUTES } from "@/shared/constans"
import { Button, Text } from "@/shared/ui"
import { useNavigate } from "react-router-dom"
import './HeroSection.css'


export const HeroSection = () => {
  const navigate = useNavigate()

  return (
    <section className='home-page__hero'>
      <div className="home-page__hero-left">
        <Text size='mini' color='accent'>PERFORMANCE SUPPLY / COLLECTION 026</Text>
        <h1>Сделай свой следующий шаг.</h1>
        <Text className='home-page__hero-p' size='big' color='foreground'>Высокоточная спортивная одежда для тех, кто много работает. Ничего лишнего. Ничто не будет вас сдерживать.</Text>
        <Button
          type='button'
          variant='primary'
          onClick={() => navigate(ROUTES.CATALOG)}>
          ПОСМОТРЕТЬ КОЛЛЕКЦИЮ →
        </Button>
        <div className="home-page__hero-bottom">
          <Text size='mini' color='foreground'>СОЗДАНО ДЛЯ ДВИЖЕНИЯ. СОЗДАНО ДЛЯ ДОЛГОВРЕМЕННОЙ РАБОТЫ.</Text>
          <Text size='mini' color='accent'>01 / 026</Text>
        </div>
      </div>
      <div className="home-page__hero-right">
        <div className='home-page__hero-image'>
          <img src="/images/athlette.png" alt="athlette" />
          <Text color='foreground' size='micro'>ДВИЖЕНИЕ / ФОКУС / ФОРМА</Text>
        </div>
      </div>
    </section>
  )
}