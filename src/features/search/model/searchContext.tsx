import { createContext } from 'react'

type SearchContextValue = {
  search: string
  setSearch: (value: string) => void
}

export const SearchContext = createContext<SearchContextValue | null>(null)



