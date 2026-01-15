import { addDoc, collection } from "firebase/firestore"
import React, { useEffect, useState } from "react"
import { toast } from "react-toastify"
import { db } from "../firebase/firebase"
import { Link } from "react-router-dom"
import logoElibray from "../assets/images/logoElibray.png"

import { DatePicker } from "antd"
import LogOutBtn from "../Components/LogOutBtn/LogOutBtn"

export default function AdminDashboard() {
  const [pdfFile, setPdfFile] = useState(null)
  const [imgfile, setImgFile] = useState(null)
  const [mainImgURL, setMainImgURL] = useState(null)
  const [mainPdfURL, setMainPdfURL] = useState(null)
  // mainWork
  const [bookdata, setBookData] = useState({
    title: "",
    author: "",
    description: "",
    category: "",
    ReleaseDate: "",
    PDFfileURL: mainPdfURL,
    coverImage: mainImgURL,
  })
  const [loading, setLoading] = useState(false)

  // console.log(bookdata.title)

  useEffect(() => {
    if (mainImgURL || mainPdfURL) {
      console.log(mainImgURL)
      console.log(mainPdfURL)
    }
  }, [mainImgURL, mainPdfURL])

  const handleUploadData = async (e) => {
    e.preventDefault()
    alert("yes")
    setLoading(true)
    // checked state
    if (
      imgfile === null ||
      pdfFile === null ||
      bookdata.author === "" ||
      bookdata.title === "" ||
      bookdata.category === "" ||
      bookdata.ReleaseDate === ""
    ) {
      toast.error("Invalid Input")
      return
    }

    try {
      const Img_Data = new FormData()
      Img_Data.append("image_file", imgfile)
      const pdf_Data = new FormData()
      pdf_Data.append("pdf_file", pdfFile)

      const [imgRes, pdfRes] = await Promise.all([
        fetch("/api/aykas/upload.php", {
          method: "POST",
          body: Img_Data,
        }),
        fetch("/api/aykas/upload.php", {
          method: "POST",
          body: pdf_Data,
        }),
      ])

      const Img = await imgRes.json()
      const Pdf = await pdfRes.json()
      const img_convert_url = `https://techrevivals.net/aykas/uploads/images/${Img.data.image_file}`
      const pdf_convert_url = `https://techrevivals.net/aykas/uploads/pdfs/${Pdf.data.pdf_file}`

      // setMainImgURL(img_convert_url)
      // setMainPdfURL(pdf_convert_url)
      // console.log("IMAGE_URL:-- " + mainImgURL)
      // console.log("PDF_URL:-- " + mainPdfURL)

      const updatedBookData = {
        ...bookdata,
        coverImage: img_convert_url,
        PDFfileURL: pdf_convert_url,
      }
      const addbookCollectionRef = collection(db, "BooksCollection")

      await addDoc(addbookCollectionRef, {
        BookRecord: updatedBookData,
        // Syed: "syed Aaliyan KAzmi",
        createdAt: new Date(),
      })
      toast.success("upload succeced")
    } catch (error) {
      console.log(error)
    }

    setMainImgURL("")
    setMainPdfURL("")
    setImgFile(null)
    setPdfFile(null)
    setBookData({
      title: "",
      author: "",
      description: "",
      category: "",
      PDFfileURL: "",
      coverImage: "",
      ReleaseDate: "",
    })
    setLoading(false)
    // console.log(bookdata.ReleaseDate)
  }

  return (
    <div className="AdminDashboard">
      <div className="bg-red-500 header_admin">
        <div className="Custom_Container">
          <div className="p-2 flex items-center gap-7 justify-between">
            <button className="mt-2 cursor-pointer">
              <Link to={"/"}>
                <div className="Logo">
                  <img src={logoElibray} alt="" />
                </div>
              </Link>
            </button>
            <h3 className="mt-3 font-semibold text-2xl Admin-Dashboard">
              Admin Dashboard
            </h3>
            <div className="mt-3">
              <LogOutBtn />
            </div>
          </div>
        </div>
      </div>
      <div className="Custom_Container">
        <div className="AdminFrom mt-5 p-2">
          <h3 className="text-2xl font-semibold">Upload A New Book</h3>
          <form action="" onSubmit={handleUploadData}>
            <div className="setInputDiv">
              <input
                type="text"
                placeholder="Book Title"
                value={bookdata.title}
                onChange={(e) =>
                  setBookData({ ...bookdata, title: e.target.value })
                }
              />
              <input
                type="text"
                placeholder="Author"
                value={bookdata.author}
                onChange={(e) =>
                  setBookData({ ...bookdata, author: e.target.value })
                }
              />
            </div>
            <textarea
              name=""
              id=""
              rows={5}
              cols={30}
              className="ml-3 p-2"
              placeholder="Book Description"
              value={bookdata.description}
              onChange={(e) =>
                setBookData({ ...bookdata, description: e.target.value })
              }></textarea>
            <div className="flex gap-2 w-full">
              <select
                className="p-2 ml-3"
                value={bookdata.category}
                onChange={(e) => {
                  setBookData({ ...bookdata, category: e.target.value })
                }}>
                <option value="">Choose Category</option>
                <option value="1">Horror</option>
                <option value="Science">Science</option>
                <option value="Novel">Novel</option>
                <option value="4">Horror</option>
                <option value="5">Funny</option>
                <option value="6">Game</option>
              </select>
              <DatePicker
                selected={bookdata.ReleaseDate}
                onChange={(date) =>
                  setBookData({
                    ...bookdata,
                    ReleaseDate: date.toISOString().split("T")[0],
                  })
                }
                className="w-[50%]"
              />
            </div>
            <div className="setInputDiv">
              <input
                type="file"
                accept="application/pdf"
                // className="p-2"
                name="pdf_file"
                className="text-sm"
                onChange={(e) => setPdfFile(e.target.files[0])}
              />
              <input
                type="file"
                accept="image/*"
                name="image_file"
                className="text-sm"
                // className="p-2 mt-5"
                onChange={(e) => setImgFile(e.target.files[0])}
              />
            </div>
            <div className="flex mt-3 justify-center items-center w-full ">
              <button
                type="submit"
                className="p-2 cursor-pointer bg-blue-700 vursor-pointer text-amber-50"
                disabled={loading}>
                {loading ? "Uploading..." : "Upload Book"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

// https://techrevivals.net/aykas/uploads/images/1767956939_istockphoto-814332352-1024x1024.jpg
