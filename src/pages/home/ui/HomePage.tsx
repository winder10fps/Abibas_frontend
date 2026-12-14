import { DesciplineSection } from './DesciplineSection/DesciplineSection'
import { HeroSection } from './HeroSection/HeroSection'
import './HomePage.css'


export const HomePage = () => {

  return (
    <div className="page home-page">
      <HeroSection />
      <DesciplineSection />
    </div>
  )
}