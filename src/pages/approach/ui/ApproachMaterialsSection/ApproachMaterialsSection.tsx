import { ROUTES } from "@/shared/constans"
import { Button, Text } from "@/shared/ui"
import { useNavigate } from "react-router-dom"
import './ApproachMaterialsSection.css'

export const ApproachMaterialsSection = () => {
  const navigate = useNavigate()

  return (
    <section className="approach-materials">
      <div>
        <Text size="mini" color="accent">ДЕТАЛИ ИМЕЮТ ЗНАЧЕНИЕ</Text>
        <h4>ПОДРОБНЕЕ ОЗНАКОМЬТЕСЬ С МАТЕРИАЛОМ.</h4>
        <Text color="foreground">Поймите, из чего состоит каждый слой, в котором вы перемещаетесь.</Text>
      </div>
      <Button
        type="button"
        variant="secondary"
        onClick={() => navigate(ROUTES.MATERIALS)}
      >
        МАТЕРИАЛЫ И ТЕХНОЛОГИИ →
      </Button>
    </section>
  )
}