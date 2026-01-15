import React from "react"
import { signInWithPopup, signInWithEmailAndPassword } from "firebase/auth"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { auth, googleProvider } from "../firebase/firebase"
import { toast } from "react-toastify"
import { GoArrowLeft } from "react-icons/go"

export default function Login() {
  const navigator = useNavigate("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errorMsg, setErrorMsg] = useState("")
  const [disableSubmit, setDisableSubmit] = useState(false)
  const HandleSubmitFrom = (e) => {
    e.preventDefault()
    // console.log(name, password, email)
    if (password.length < 6) {
      setErrorMsg("Min 6 Character")
      return
    }

    setDisableSubmit(true)

    signInWithEmailAndPassword(auth, email, password)
      .then(async (res) => {
        setDisableSubmit(false)
        navigator("/")
        toast.success("Login successful!")
      })
      .catch((err) => {
        setDisableSubmit(false)
        setErrorMsg(err.message)
      })
  }
  const SingInGoogle = async () => {
    await signInWithPopup(auth, googleProvider)
    toast.success("LogIn successful!")
    navigator("/")
  }

  return (
    <div>
      <div>
        <div className="screenCenter">
          <div className="LoginPage SignupPage">
            <Link to={"/"}>
              <GoArrowLeft className="GoArrowLeft" size={20} />
            </Link>

            <h1 className="text-3xl font-semibold pb-2 ml-2 mt-3">Login</h1>
            <form action="" className="p-2 mt-2" onSubmit={HandleSubmitFrom}>
              <input
                type="email"
                placeholder="Enter email address"
                // required
                onChange={(e) => setEmail(e.target.value)}
                value={email}
              />
              <input
                type="password"
                placeholder="Enter Password "
                // required
                onChange={(e) => {
                  const passVal = e.target.value
                  setPassword(passVal)
                  if (passVal.length >= 6) {
                    setErrorMsg("")
                  }
                }}
                value={password}
              />
              <h5 className="Pass_error">{errorMsg}</h5>

              <div className="OR_or">
                <h2>or</h2>
              </div>
              <div className="Connect-With-Google" onClick={SingInGoogle}>
                <h2>Connect With Google</h2>
              </div>
              <div className="Bottom_Button">
                <button
                  className="Submit_btn"
                  type="submit"
                  disabled={disableSubmit}>
                  Signup
                </button>
                <p>
                  Already have an account
                  <span>
                    <Link to={"/signup"}>Sign Up</Link>
                  </span>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
