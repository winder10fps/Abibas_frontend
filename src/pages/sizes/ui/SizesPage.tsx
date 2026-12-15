import { InfoPageLayout, SepparatorLine } from "@/shared/ui"
import { SizesTableSection } from "./SizesTableSection/SizesTableSection"
import { CutSection } from "./CutSection/CutSection"

export const SizesPage = () => {
  return (
    <InfoPageLayout
      subheading="РАЗМЕРЫ"
      heading="НАЙДИ СВОЮ ФОРМУ."
      text="Измеряйте свое тело, а не одежду. Все указанные ниже размеры относятся к размерам тела для нашей спортивной одежды унисекс."
    >
      <SizesTableSection />
      <SepparatorLine />
      <CutSection />
    </InfoPageLayout>
  )
}