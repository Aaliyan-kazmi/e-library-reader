import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import "./index.css"
import App from "./App.jsx"
import { BrowserRouter } from "react-router-dom"

import { ToastContainer } from "react-toastify"
import { BioProvider } from "./Context/ContextApi.jsx"
// import { BioContext, BioProvider } from "./Context/ContextApi.jsx"

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BioProvider>
      <BrowserRouter>
        <App />
        <ToastContainer />
      </BrowserRouter>
    </BioProvider>
  </StrictMode>
)
