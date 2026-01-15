import React, { useEffect, useState } from "react"
import { Document, Page, pdfjs } from "react-pdf"
import { doc, setDoc, getDoc, serverTimestamp } from "firebase/firestore"
import { db } from "../../firebase/firebase"

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url
).toString()

export default function PdfReader({ id, pdfDoc }) {
  // console.log(pdfDoc)

  const [numPages, setNumPages] = useState(null)
  const [pageNumber, setPageNumber] = useState(1)
  const [scale, setScale] = useState(1.0)
  const [isPageLoaded, setIsPageLoaded] = useState(false)

  const maniPdfUrl = pdfDoc.BookRecord.PDFfileURL
  // console.log(maniPdfUrl)
  const cleanPath = maniPdfUrl.replace("https://techrevivals.net", "")
  const proxiedUrl = `/api${cleanPath}`
  // page Number set
  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages)
  }

  // get and show Page In To Firebase

  useEffect(() => {
    if (!id) return
    const getSavedPage = async () => {
      try {
        const docRef = doc(db, "BooksCollection", id)
        const docSnap = await getDoc(docRef)

        if (docSnap.exists()) {
          const data = docSnap.data()
          if (data?.savePage) {
            setPageNumber(data.savePage)
          }
        }
        setIsPageLoaded(true)
      } catch (error) {
        console.error(error)
      }
    }

    getSavedPage()
  }, [id])

  // save Page In To Firebase

  useEffect(() => {
    if (!id || !isPageLoaded) return

    const savePageToFirebase = async () => {
      try {
        await setDoc(
          doc(db, "BooksCollection", id),
          {
            savePage: pageNumber,
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        )
      } catch (error) {
        console.error("Error saving page:", error)
      }
    }

    savePageToFirebase()
  }, [pageNumber, id, isPageLoaded])

  // console.log("pageNumber to save:", pageNumber)

  return (
    <div className="PdfReader flex flex-col items-center ">
      <div className="sticky top-0 z-10 flex flex-wrap gap-4 mb-4 bg-white p-3 rounded-xl shadow-lg items-center">
        <div className="flex gap-2 border-r pr-4 border-amber-200">
          <button
            disabled={pageNumber <= 1}
            onClick={() => setPageNumber((prev) => prev - 1)}
            className="bg-amber-100 hover:bg-amber-200 px-3 py-1 rounded disabled:opacity-30">
            Prev
          </button>
          <span className="text-amber-900 font-bold mt-1">
            {pageNumber} / {numPages || "--"}
          </span>
          <button
            disabled={pageNumber >= numPages}
            onClick={() => setPageNumber((Nextbtn) => Nextbtn + 1)}
            className="bg-amber-100 hover:bg-amber-200 px-3 py-1 rounded disabled:opacity-30">
            Next
          </button>
        </div>

        <div className="flex gap-2 items-center">
          <button
            onClick={() =>
              setScale((ZoomIn) => {
                return Math.max(ZoomIn - 0.2, 0.5)
              })
            }
            className="bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded font-bold">
            -
          </button>
          <span className="w-12 text-center font-mono">
            {Math.round(scale * 100)}%
          </span>
          <button
            onClick={() =>
              setScale((ZoomOut) => {
                return Math.min(ZoomOut + 0.2, 3.0)
              })
            }
            className="bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded font-bold">
            +
          </button>
        </div>
        {/* <button className="text-sm p-2 bg-blue-600 cursor-pointer  text-white">
          Read Book
        </button> */}
      </div>

      <div className="overflow-auto max-w-full bg-white shadow-2xl  rounded">
        <Document
          file={proxiedUrl}
          onLoadSuccess={onDocumentLoadSuccess}
          loading={<p>Opening PDF...</p>}>
          <Page
            pageNumber={pageNumber}
            scale={scale}
            width={window.innerWidth > 600 ? 600 : window.innerWidth - 40}
            renderTextLayer={false}
            renderAnnotationLayer={false}
          />
        </Document>
      </div>
    </div>
  )
}
