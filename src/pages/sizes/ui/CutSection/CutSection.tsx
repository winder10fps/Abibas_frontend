import { Text } from '@/shared/ui'
import './CutSection.css'

export const CutSection = () => {
  return (
    <section className='cut-section'>
      <div className="cut-section__card">
        <h6>ОБЫЧНЫЙ КРОЙ</h6>
        <Text size='mini' color='foreground'>Есть место для лёгкого слоя одежды. Свобода движений.</Text>
      </div>
      <div className="cut-section__card">
        <h6>СПОРТИВНЫЙ КРОЙ</h6>
        <Text size='mini' color='foreground'>Плотно облегает грудь. Свободно сидит на талии.</Text>
      </div>
      <div className="cut-section__card">
        <h6>ПОМОЖЕМ ВЫБРАТЬ</h6>
        <Text size='mini' color='foreground'>support@abibas.com / пн–пт, 9:00–18:00 по московскому времени</Text>
      </div>
    </section>
  )
}