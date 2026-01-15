import React, { useState } from "react"
import { IoHomeSharp } from "react-icons/io5"
import { MdLibraryBooks } from "react-icons/md"
import { FaUser } from "react-icons/fa"
import { IoLibrarySharp } from "react-icons/io5"
import { Link } from "react-router-dom"
import { useMainHooks } from "../../Context/ContextApi"
import LogOutBtn from "../LogOutBtn/LogOutBtn"
import logoElibray from "../../assets/images/logoElibray.png"
import { RiAdminLine } from "react-icons/ri"
import { FaBars } from "react-icons/fa6"

export default function Navbar({ userName }) {
  const { active_section, setActive_Section } = useMainHooks()
  // console.log("navbar--- ", userName)
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="">
      <div className="flex justify-between items-center">
        <Link to={"/"}>
          <div className="Logo">
            <img src={logoElibray} alt="" />
          </div>
        </Link>
        <ul className="Nav_List topNavBar flex gap-1">
          <li
            className={active_section === "Home001" ? "listAcive" : ""}
            onClick={(e) => setActive_Section("Home001")}>
            <IoHomeSharp size={21} />
            <span>Home</span>
          </li>
          <li
            className={active_section === "Library002" ? "listAcive" : ""}
            onClick={(e) => setActive_Section("Library002")}>
            <MdLibraryBooks size={21} />
            <span>Library</span>
          </li>
          <li
            className={active_section === "MyBooks003" ? "listAcive" : ""}
            onClick={(e) => setActive_Section("MyBooks003")}>
            <IoLibrarySharp size={21} />
            <span>My Books</span>
          </li>
          <li
            className={active_section === "Profile004" ? "listAcive" : ""}
            onClick={(e) => setActive_Section("Profile004")}>
            <FaUser size={21} />
            <span>Profile</span>
          </li>
        </ul>
        <div className="navbar_Right_Side flex gap-3 text-amber-50">
          {userName === "admin123" ? (
            <Link to={"/admindashboard"}>
              <button className="LogoutBtn underline text-black!">
                <RiAdminLine size={25} />
                Admin
              </button>
            </Link>
          ) : (
            ""
          )}

          <LogOutBtn />
        </div>
        <div className="SideBar" onClick={() => setIsOpen(true)}>
          <FaBars />
        </div>
      </div>

      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white z-50 shadow-2xl transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex justify-between items-center p-4 border-b">
          <span className="font-bold text-lg">Menu</span>
          <button onClick={() => setIsOpen(false)}>✕</button>
        </div>

        <ul className="flex flex-col gap-5 p-4 font-medium">
          <div className="Mobile-ul_List" onClick={() => setIsOpen(false)}>
            <li
              className={active_section === "Home001" ? "listAcive" : ""}
              onClick={(e) => setActive_Section("Home001")}>
              <IoHomeSharp size={21} />
              <span>Home</span>
            </li>
          </div>

          <div className="Mobile-ul_List" onClick={() => setIsOpen(false)}>
            <li
              className={active_section === "Library002" ? "listAcive" : ""}
              onClick={(e) => setActive_Section("Library002")}>
              <MdLibraryBooks size={21} />
              <span>Library</span>
            </li>
          </div>
          <div className="Mobile-ul_List" onClick={() => setIsOpen(false)}>
            <li
              className={active_section === "MyBooks003" ? "listAcive" : ""}
              onClick={(e) => setActive_Section("MyBooks003")}>
              <IoLibrarySharp size={21} />
              <span>My Books</span>
            </li>
          </div>
          <div className="Mobile-ul_List" onClick={() => setIsOpen(false)}>
            <li
              className={active_section === "Profile004" ? "listAcive" : ""}
              onClick={(e) => setActive_Section("Profile004")}>
              <FaUser size={21} />
              <span>Profile</span>
            </li>
          </div>

          {userName === "admin123" && (
            <li onClick={() => setIsOpen(false)}>
              <Link to="/admindashboard" className="flex items-center gap-2">
                <RiAdminLine /> Admin
              </Link>
            </li>
          )}

          <LogOutBtn />
        </ul>
      </div>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  )
}
