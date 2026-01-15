import { createContext, useContext, useState } from "react"

export const BioContext = createContext()

export const BioProvider = ({ children }) => {
  const [active_section, setActive_Section] = useState("Home001")
  const [userEmail, setUserEmail] = useState("")

  return (
    <BioContext.Provider
      value={{ active_section, setActive_Section, userEmail, setUserEmail }}>
      {children}
    </BioContext.Provider>
  )
}

// custom hook
export const useMainHooks = () => {
  return useContext(BioContext)
}
