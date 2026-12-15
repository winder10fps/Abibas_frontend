import { AboutSection } from "./AboutSection/AboutSection"
import { PrinciplesSection } from "./PrinciplesSection/PrinciplesSection"
import { PurposeAndCultureSections } from "./PurposeAndCultureSections/PurposeAndCultureSections"

export const AboutPage = () => {
  return (
    <div className="page">
      <AboutSection />
      <PurposeAndCultureSections />
      <PrinciplesSection />
    </div>
  )
}