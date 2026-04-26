import { createContext, useContext, useState } from 'react'

const lookSugestContenxt = createContext()

export const LookSugestProvider = ({ children }) => {
  const [sugestion, setSugestion] = useState(null)

  return (
    <lookSugestContenxt.Provider value={{ sugestion, setSugestion }}>
      {children}
    </lookSugestContenxt.Provider>
  )
}

export const uselookSugestContenxt = () => useContext(lookSugestContenxt)