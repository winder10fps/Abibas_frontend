import { InfoPageLayout } from "@/shared/ui"
import { PrinciplesSection } from "./PrinciplesSection/PrinciplesSection"
import { PurposeAndCultureSections } from "./PurposeAndCultureSections/PurposeAndCultureSections"

export const AboutPage = () => {
  return (
    <InfoPageLayout
      heading="НЕ РАДИ ШУМА. РАДИ РАБОТЫ."
      subheading="О НАС"
      text="Техническая спортивная одежда для повседневных занятий. Мы создаём то, что вам нужно, убираем всё ненужное, а остальное оставляем на ваше усмотрение."
    >
      <PurposeAndCultureSections />
      <PrinciplesSection />
    </InfoPageLayout>
  )
}