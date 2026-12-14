import { useState, type ReactNode } from "react"
import { SearchContext } from "./searchContext"

export const SearchProvider = ({ children }: { children: ReactNode }) => {
  const [search, setSearch] = useState('')

  return (
    <SearchContext.Provider value={{ search, setSearch }}>
      {children}
    </SearchContext.Provider>
  )
}