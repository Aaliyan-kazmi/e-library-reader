import { Route, Routes } from "react-router-dom"
import "./App.css"
import "./Login.css"
import UserDashboard from "./Pages/UserDashboard"
import Login from "./Pages/Login"
import SignUp from "./Pages/SignUp"
import AdminDashboard from "./Pages/AdminDashboard"
import ErrorPage from "./Pages/ErrorPage"
import { useEffect, useState } from "react"
import { auth } from "./firebase/firebase"
import ShowPdfReager from "./Pages/ShowPdfReager"
import { useMainHooks } from "./Context/ContextApi"

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  const [userName, SetUserName] = useState("")
  const [adminCheck, SetAdminCheck] = useState("")
  const { userEmail, setUserEmail } = useMainHooks("")

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        SetUserName(user.displayName)
        setIsAuthenticated(true)
        setUserEmail(user)
      } else {
        SetUserName("")
        setIsAuthenticated(false)
      }
      // console.log(user.displayName)
    })

    return () => unsubscribe()
  }, [])
  console.log(userName)

  return (
    <div>
      <Routes>
        <Route path="/signup" element={<SignUp />} />

        <Route
          path="/"
          element={
            isAuthenticated ? (
              <UserDashboard
                userName={userName}
                Authenticated={isAuthenticated}
              />
            ) : (
              <ErrorPage />
            )
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/admindashboard" element={<AdminDashboard />} />
        <Route path="/errorpage" element={<ErrorPage />} />

        <Route
          path="/pdfshow/:id"
          element={isAuthenticated ? <ShowPdfReager /> : <ErrorPage />}
        />
      </Routes>
    </div>
  )
}

export default App
