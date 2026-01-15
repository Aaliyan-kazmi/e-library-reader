import React from "react"
import { useMainHooks } from "../../Context/ContextApi"

export default function ProfileUser() {
  const { userEmail, setUserEmail } = useMainHooks()
  console.log(userEmail.email)

  return (
    <div className=" Custom_Container p-3">
      <div className="p-3 ProfilePage">
        <div className="ProfilePage_Card">
          <h1 className="text-lg">Name: {userEmail.displayName}</h1>
          <h1 className="text-lg">Email: {userEmail.email}</h1>
          <h1 className="text-lg">
            Total Book Read: <span className="text-blue-600">5</span>
          </h1>
        </div>
      </div>
    </div>
  )
}
