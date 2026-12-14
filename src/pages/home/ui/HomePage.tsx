import { DesciplineSection } from './DesciplineSection/DesciplineSection'
import { FeaturedProducts } from './FeaturedProducts/FeaturedProducts'
import { HeroSection } from './HeroSection/HeroSection'
import './HomePage.css'


export const HomePage = () => {

  return (
    <div className="page home-page">
      <HeroSection />
      <DesciplineSection />
      <FeaturedProducts />
    </div>
  )
}