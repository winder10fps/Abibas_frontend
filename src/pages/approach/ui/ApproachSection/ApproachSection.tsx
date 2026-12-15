import { SepparatorLine, Text } from "@/shared/ui"
import './ApproachSection.css'

export const ApproachSection = () => {
  return (
    <section className="approach-section">
      <div className="aproach-section__card">
        <span className="aproach-section__card-number">01</span>
        <SepparatorLine />
        <Text size="mini" color="foreground">ИННОВАЦИИ</Text>
        <h4>СТАВИМ ПОД СОМНЕНИЕ ВСЁ</h4>
        <Text color="foreground">Начинайте с движения, а не с доски настроения. Мы изучаем, где спортсмены чувствуют трение, а затем создаем прототипы, пока отвлекающий фактор не исчезнет.</Text>
        <div className="aproach-section__card-bottom">
          <Text size="mini">Полевые замеры → Прототип → Испытание на износ</Text>
        </div>
      </div>

      <div className="aproach-section__card">
        <span className="aproach-section__card-number">02</span>
        <SepparatorLine />
        <Text size="mini" color="foreground">ТЕХНОЛОГИЯ ТКАНЕЙ</Text>
        <h4>СОЗДАЁМ СВОЕ ОЩУЩЕНИЕ.</h4>
        <Text color="foreground">Вес, эластичность, восстановление формы и воздухопроницаемость. Каждая ткань подбирается для выполнения конкретной задачи и тестируется в составе готового изделия.</Text>
        <div className="aproach-section__card-bottom">
          <Text size="mini">Лаборатория материалов → Примерка → Проверка</Text>
        </div>
      </div>

      <div className="aproach-section__card">
        <span className="aproach-section__card-number">03</span>
        <SepparatorLine />
        <Text size="mini" color="foreground">УСТОЙЧИВОЕ РАЗВИТИЕ</Text>
        <h4>ДОБИВАЕМСЯ УСПЕХА.</h4>
        <Text color="foreground">Долговечность — наш главный приоритет. Мы отдаем приоритет переработанным волокнам там, где это позволяет производительность, сокращаем излишки и делимся информацией.</Text>
        <div className="aproach-section__card-bottom">
          <Text size="mini">Тщательно выбираем поставщиков → Создаем долговечные решения</Text>
        </div>
      </div>
    </section>
  )
}