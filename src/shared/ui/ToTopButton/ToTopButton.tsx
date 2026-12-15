import { useEffect, useState } from 'react'
import './ToTopButton.css'

export const ToTopButton = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibillity = () => {
      if (window.scrollY > 400) {
        setIsVisible(true)
      }
      else {
        setIsVisible(false)
      }
    }

    window.addEventListener('scroll', toggleVisibillity)
    return () => window.removeEventListener('scroll', toggleVisibillity)
  }, [])

  const scrollToTop = () => {
    scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  if (!isVisible) return null

  return (
    <button
      className="to-top-button"
      onClick={scrollToTop}
    >
      <img src="/icons/right.svg" alt="T" />
    </button>
  )
}