import { Button, SepparatorLine, Text } from "@/shared/ui"
import './PurposeAndCultureSections.css'
import { ROUTES } from "@/shared/constans"
import { useNavigate } from "react-router-dom"

export const PurposeAndCultureSections = () => {
  const navigate = useNavigate()

  return (
    <>
      <section className="purpose-section p-c-section">
        <div className="p-c-section__img">
          <Text size="mini">Философия бренда — исследование движения</Text>
          <img src="/images/about1.png" alt="" />
        </div>
        <div className="p-c-section__text">
          <Text size="mini" color="accent">01 / НАЗНАЧЕНИЕ</Text>
          <h3>Меньше отвлекающих факторов. Больше сосредоточенности.</h3>
          <Text color="foreground">Прогресс редко бывает громким. Он происходит перед восходом солнца, в последнем повторении, на долгом пути домой.</Text>
          <Text color="foreground">ABIBAS существует для таких моментов. Продуманный крой. Специально разработанные ткани. Никаких лишних деталей.</Text>
          <Text>Основано в 2026 году / Москва</Text>
        </div>
      </section>

      <SepparatorLine />

      <section className="culture-section p-c-section">
        <div className="p-c-section__text">
          <Text size="mini" color="accent">02 / КУЛЬТУРА</Text>
          <h3>Обычные спортсмены. Общие стремления.</h3>
          <Text color="foreground">Подиум не требуется. Мы разрабатываем дизайн вместе с бегунами, тяжелоатлетами и просто теми, кто постоянно приходит на тренировки.</Text>
          <Text color="foreground">Проверено в реальных условиях. Доработано на основе честной обратной связи. Создано, чтобы занять достойное место в вашей программе.</Text>
          <Button
            type="button"
            variant="secondary"
            onClick={() => navigate(ROUTES.APPROACH)}>
            НАШ ПОДХОД →
          </Button>
        </div>
        <div className="p-c-section__img">
          <Text size="mini">Спортивная культура</Text>
          <img src="/images/about2.png" alt="" />
        </div>
      </section>
    </>
  )
}