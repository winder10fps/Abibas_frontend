import { InfoPageLayout, SepparatorLine } from "@/shared/ui"
import { ApproachSection } from "./ApproachSection/ApproachSection"
import { ApproachMaterialsSection } from "./ApproachMaterialsSection/ApproachMaterialsSection"

export const ApproachPage = () => {
  return (
    <InfoPageLayout
      heading="ЦЕЛЬ В КАЖДОМ ПРОЦЕССЕ."
      subheading="НАШ ПОДХОД"
      text="От первого вопроса до последнего шва. Продуманная система для оборудования, которое не мешает вам.">
      <ApproachSection />
      <SepparatorLine />
      <ApproachMaterialsSection />
    </InfoPageLayout>
  )
}