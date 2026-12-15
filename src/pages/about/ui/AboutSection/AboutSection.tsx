import { Text } from "@/shared/ui"
import './AboutSection.css'

export const AboutSection = () => {
  return (
    <section className="about-section">
      <Text size="mini" color="accent">О НАС</Text>
      <h2>НЕ РАДИ ШУМА. РАДИ РАБОТЫ.</h2>
      <Text color="foreground">Техническая спортивная одежда для повседневных занятий. Мы создаём то, что вам нужно, убираем всё ненужное, а остальное оставляем на ваше усмотрение.</Text>
    </section>
  )
}