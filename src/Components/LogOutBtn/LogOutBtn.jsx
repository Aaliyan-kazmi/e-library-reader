import React from "react"
import { FaUser } from "react-icons/fa"
import { signOut } from "firebase/auth"
import { useNavigate } from "react-router-dom"
import { auth } from "../../firebase/firebase"
import { toast } from "react-toastify"

export default function LogOutBtn() {
  const navigate = useNavigate("")

  const Logout = async () => {
    await signOut(auth)
    toast.success("LogOut successful!")
    navigate("/login")
  }
  return (
    <button onClick={Logout} className="LogoutBtn">
      <FaUser size={20} />
      LogOut
    </button>
  )
}
