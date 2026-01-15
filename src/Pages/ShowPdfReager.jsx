import React, { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"
import PdfReader from "../Components/PDFReader/PDFReader"
import { doc, getDoc } from "firebase/firestore"
import { db } from "../firebase/firebase"
import { FaLongArrowAltLeft } from "react-icons/fa"
import { FaUser } from "react-icons/fa"
import LogOutBtn from "../Components/LogOutBtn/LogOutBtn"
import logoElibray from "../assets/images/logoElibray.png"

export default function ShowPdfReager() {
  const { id } = useParams()

  const [pdfDoc, setPdfDoc] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getPdfData = async () => {
      try {
        const docRef = doc(db, "BooksCollection", id)
        const docSnap = await getDoc(docRef)
        setPdfDoc(docSnap.data())
        if (docSnap.exists()) {
          setPdfDoc(docSnap.data())
        } else {
          console.log("No such document!")
        }
      } catch (error) {
        console.log(error)
      } finally {
        setLoading(false)
      }
    }
    getPdfData()
  }, [id])

  if (loading) return <div>Loading...</div>

  return (
    <div>
      <div className="pdfviewheader p-3 ">
        <div className="Custom_Container">
          <div className="flex justify-between items-center">
            <ul className="Nav_List flex gap-1">
              <Link to={"/"}>
                <div className="Logo">
                  <img src={logoElibray} alt="" />
                </div>
              </Link>
            </ul>
            <div className="flex gap-3 text-amber-50">
              <LogOutBtn />
            </div>
          </div>
        </div>
      </div>
      <div className="HomePagesection ">
        <div className="All_books_Show Custom_Container ">
          <PdfReader pdfDoc={pdfDoc} id={id} />
        </div>
      </div>
    </div>
  )
}
