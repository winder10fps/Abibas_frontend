import type { ReactNode } from "react"
import { Text } from "../Text/Text"
import './InfoPageLayout.css'

type InfoPageLayoutProps = {
  heading: string,
  subheading: string,
  text: string,
  children: ReactNode
}

export const InfoPageLayout = ({ heading, subheading, text, children }: InfoPageLayoutProps) => {
  return (
    <div className="page info-page-layout">
      <section className="info-page-layout__top">
        <Text size="mini" color="accent">{subheading}</Text>
        <h2>{heading}</h2>
        <Text color="foreground">
          {text}
        </Text>
      </section>
      {children}
    </div>
  )
}