import { ROUTES } from "@/shared/constans"
import { CustomLink, Text } from "@/shared/ui"
import './DesciplineSection.css'
import { useNavigate } from "react-router-dom"

export const DesciplineSection = () => {
  const navigate = useNavigate()

  return (
    <section className="descipline-section">
      <Text size="mini" color="accent">01 / НАЙДИТЕ СВОЙ ФОКУС</Text>
      <div className="descipline-section__line">
        <h2>ВАША ДИСЦИПЛИНА. ВАШЕ СНАРЯЖЕНИЕ.</h2>
        <CustomLink size="default" color="light" to={ROUTES.CATALOG}>
          Посмотреть все товары →
        </CustomLink>
      </div>
      <div className="descipline-section__cards">
        <div
          className="descipline-section__card"
          onClick={() => navigate(ROUTES.CATALOG)}
        >
          <div className="descipline-section__card-image">
            <img src="/images/category1.png" alt="category" />
          </div>
          <h4>БЕГ →</h4>
          <Text color="foreground">Впереди еще много миль.</Text>
        </div>
        <div
          className="descipline-section__card"
          onClick={() => navigate(ROUTES.CATALOG)}
        >
          <img src="/images/category2.png" alt="category" />
          <h4>ПОВСЕДНЕВНАЯ →</h4>
          <Text color="foreground">Создано для ваших следующих повторений.</Text>
        </div>
        <div
          className="descipline-section__card"
          onClick={() => navigate(ROUTES.CATALOG)}
        >
          <img src="/images/category3.png" alt="category" />
          <h4>ТЕРМО →</h4>
          <Text color="foreground">Готов ко всему.</Text>
        </div>
      </div>
    </section>
  )
}