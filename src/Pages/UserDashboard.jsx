import { signOut } from "firebase/auth"
import React, { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { auth, db } from "../firebase/firebase"
import { toast } from "react-toastify"
import Navbar from "../Components/Navbar/Navbar"
import Library from "../Components/Library/Library"
import { useMainHooks } from "../Context/ContextApi"
import Herosection from "../Components/Herosection/Herosection"
import ProfileUser from "../Components/ProfileUser/ProfileUser"
import MyBooks from "../Components/MyBooks/MyBooks"
import { collection, getDocs } from "firebase/firestore"

export default function UserDashboard({ userName, Authenticated }) {
  const { active_section } = useMainHooks()

  const [sharedData, setSharedData] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "BooksCollection"))
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
        setSharedData(data)
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // console.log(sharedData)

  return (
    <div className="p-1">
      <div className="HomePage">
        <header className="p-2">
          <div className="Custom_Container">
            <Navbar userName={userName} />
          </div>
        </header>

        <div className="HeroSection mt-3">
          <div className="Custom_Container">
            <div>
              {active_section === "Home001" ? (
                <Herosection
                  userName={userName}
                  sharedData={sharedData}
                  loading={loading}
                />
              ) : (
                ""
              )}
              {active_section === "Library002" ? <Library /> : ""}

              {active_section === "Profile004" ? <ProfileUser /> : ""}

              {active_section === "MyBooks003" ? (
                <MyBooks
                  userName={userName}
                  sharedData={sharedData}
                  loading={loading}
                />
              ) : (
                ""
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
