import { Text } from "@/shared/ui"
import './PrinciplesSection.css'

export const PrinciplesSection = () => {
  return (
    <section className="principle-section">
      <div className="principle-section__card">
        <h4>01</h4>
        <Text size="big">Функция прежде всего</Text>
        <Text color="foreground">У каждого шва есть своё предназначение.</Text>
      </div>
      <div className="principle-section__card">
        <h4>02</h4>
        <Text size="big">Создано для повторения</Text>
        <Text color="foreground">Создано не только на один сезон.</Text>
      </div>
      <div className="principle-section__card">
        <h4>03</h4>
        <Text size="big">Постоянно развивается</Text>
        <Text color="foreground">Лучше всего это достигается путем тестирования в реальных условиях.</Text>
      </div>
    </section>
  )
}