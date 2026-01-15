import React, { useEffect, useState } from "react"
import { IoSearchSharp } from "react-icons/io5"
import { IoHomeSharp } from "react-icons/io5"
import { RiGraduationCapFill } from "react-icons/ri"
import { collection, getDocs } from "firebase/firestore"
import { db } from "../../firebase/firebase"
import { useNavigate } from "react-router-dom"

export default function Library() {
  const [books, setBooks] = useState([])
  const [filteredBooks, setFilteredBooks] = useState([])
  const [search, setSearch] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    getBooksData()
  }, [])

  const getBooksData = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "BooksCollection"))
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))

      setBooks(data)
      setFilteredBooks(data)
      //   console.log(data)
      setLoading(false)
    } catch (error) {
      console.log(error)
      setLoading(false)
    }
  }

  const SearchBooks = (e) => {
    const valueShow = e.target.value
    console.log(valueShow)
    const filterData = books.filter((book) => {
      return (
        //   console.log(book.BookRecord.title)
        book.BookRecord?.title.toLowerCase().includes(valueShow) ||
        book.BookRecord?.author.toLowerCase().includes(valueShow)
      )
    })
    setFilteredBooks(filterData)
  }

  //   console.log(search)
  //   filterCategory work
  const filterCategory = (e) => {
    setActiveCategory(e)
    if (e === "All") {
      setFilteredBooks(books)
      return
    }
    const filtered = books.filter((book) => {
      return (
        //   console.log(book.BookRecord.category)
        book.BookRecord?.category === e
      )
    })
    setFilteredBooks(filtered)
  }

  return (
    <div className="Library p-4 pt-3">
      <div className="">
        <div className="searchAndFilter">
          <div className="flex flex-wrap items-center gap-5">
            <h1 className="text-2xl font-bold text-blue-700">
              Welcome to Open Library:
            </h1>
            <div className="SearchBar LibarPage_Search">
              <input type="text" placeholder="Search" onChange={SearchBooks} />
              <IoSearchSharp size={21} />
            </div>
          </div>
          {/* Categories */}
          <div className=" p-2 w-full mt-3">
            <div className="flex gap-3 items-center">
              <h2 className="text-xl font-semibold Categories_navlist">
                Categories:
              </h2>
              <ul className="Nav_List libray_category flex gap-3">
                <li
                  className={activeCategory === "All" ? "listAcive" : ""}
                  onClick={() => {
                    filterCategory("All")
                  }}>
                  <IoHomeSharp size={18} />
                  <span>All</span>
                </li>
                <li
                  className={activeCategory === "Science" ? "listAcive" : ""}
                  onClick={() => {
                    filterCategory("Science")
                  }}>
                  <RiGraduationCapFill size={18} />
                  <span>Science</span>
                </li>
                <li
                  className={activeCategory === "Fiction" ? "listAcive" : ""}
                  onClick={() => {
                    filterCategory("Fiction")
                  }}>
                  <RiGraduationCapFill size={18} />
                  <span>Fiction</span>
                </li>
                <li
                  className={activeCategory === "Horror" ? "listAcive" : ""}
                  onClick={() => {
                    filterCategory("Horror")
                  }}>
                  <RiGraduationCapFill size={18} />
                  <span>Horror</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="All_books_Show">
          <div className="flex gap-5 flex-wrap justify-start">
            {filteredBooks.map((book, i) => {
              return (
                <div key={i} id={book.id} className="col-2-books">
                  <div className="CoverImg">
                    <img src={book.BookRecord.coverImage} alt="" />
                  </div>
                  <div className="book_details">
                    <h2>{book.BookRecord.title}</h2>
                    <h3>
                      by: <span>{book.BookRecord.author}</span>
                    </h3>
                    <h3>
                      Date: <span>{book.BookRecord.ReleaseDate}</span>
                    </h3>
                    <button
                      onClick={() => navigate(`/pdfshow/${book.id}`)}
                      className="p-2 cursor-pointer bg-blue-700 mt-2 text-amber-100">
                      Read Now
                    </button>
                    {/* <button className="p-2 cursor-pointer bg-blue-700 mt-2 text-amber-100">
                        Read Now
                      </button> */}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
