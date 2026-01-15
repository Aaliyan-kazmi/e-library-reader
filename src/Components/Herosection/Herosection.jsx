import React, { useState } from "react"
import { IoSearchSharp } from "react-icons/io5"
import { IoHomeSharp } from "react-icons/io5"
import { RiGraduationCapFill } from "react-icons/ri"
import { useNavigate } from "react-router-dom"
import BooksAdd from "../../assets/images/BooksAdd.png"

export default function Herosection({ userName, sharedData, loading }) {
  // console.log(userName, loading, sharedData)
  const navigate = useNavigate()
  const [filteredBooks, setFilteredBooks] = useState([])
  const [activeCategory, setActiveCategory] = useState("All")

  const SearchBooks = (e) => {
    const valueShow = e.target.value
    console.log(valueShow)
    const filterData = sharedData.filter((book) => {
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
      setFilteredBooks(sharedData)
      return
    }
    const filtered = sharedData.filter((book) => {
      return (
        //   console.log(book.BookRecord.category)
        book.BookRecord?.category === e
      )
    })
    setFilteredBooks(filtered)
  }

  const lastReadBook = sharedData
    .filter((book) => book.savePage > 0)
    .sort((a, b) => b.savePage - a.savePage)[0]
  // console.log(lastReadBook)

  const recentlyReadBooks = sharedData
    .filter((book) => book.savePage > 0)
    .sort((a, b) => b.savePage - a.savePage)

  return (
    <div>
      <div className="Library p-4  pt-3">
        <div className="welcome_page">
          <h1 className="text-3xl font-bold mb-2 text-blue-950">
            Welcome , {userName}!
          </h1>
          <h6>Explore your library</h6>
        </div>
        <div className="home_header flex gap-2 ">
          <div className="col_head_home">
            <div className="TotalBooks flex gap-4 mt-3 mb-5 ">
              <div className="Recently-Books">
                <div>
                  <h4 className="text-lg font-semibold mb-1">Total Books</h4>
                  <h1 className="text-4xl font-bold">{sharedData.length}</h1>
                </div>
                <div className="booksImage">
                  <img
                    src="https://img.freepik.com/free-vector/text-books-library-isolated-icon_24877-83372.jpg?semt=ais_hybrid&w=740&q=80"
                    alt=""
                  />
                </div>
              </div>
              <div className="Recently-Books">
                <div>
                  <h4 className="text-lg font-semibold mb-1">Recently Added</h4>
                  <h1 className="text-4xl font-bold">
                    {sharedData.slice(0, 4).length}
                  </h1>
                </div>
                <div className="booksImage">
                  <img src={BooksAdd} alt="" />
                </div>
              </div>
            </div>
            <div className="SearchBar ">
              <input type="text" placeholder="Search" onChange={SearchBooks} />
              <IoSearchSharp size={21} />
            </div>
          </div>
          <div className="col_head_home02">
            {lastReadBook && (
              <div className="resumeBook">
                <div className="ResumeBookcover">
                  <img src={lastReadBook.BookRecord.coverImage} alt="" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold">Continue Reading</h2>
                  <h4 className="text-lg">{lastReadBook.title}</h4>
                  <h6>| page {lastReadBook.savePage}</h6>
                  <button
                    className="Resume-Reading-Btn"
                    onClick={() => navigate(`/pdfshow/${lastReadBook.id}`)}>
                    Resume Reading
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="HomePagesection">
          <div className="searchAndFilter items-center justify-between pr-6 flex">
            <div className="p-2 ">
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
                    <IoHomeSharp size={18} className="CategoryIcon" />
                    <span>All</span>
                  </li>
                  <li
                    className={activeCategory === "Science" ? "listAcive" : ""}
                    onClick={() => {
                      filterCategory("Science")
                    }}>
                    <RiGraduationCapFill size={18} className="CategoryIcon" />
                    <span>Science</span>
                  </li>
                  <li
                    className={activeCategory === "Fiction" ? "listAcive" : ""}
                    onClick={() => {
                      filterCategory("Fiction")
                    }}>
                    <RiGraduationCapFill size={18} className="CategoryIcon" />
                    <span>Fiction</span>
                  </li>

                  <li
                    className={activeCategory === "Horror" ? "listAcive" : ""}
                    onClick={() => {
                      filterCategory("Horror")
                    }}>
                    <RiGraduationCapFill size={18} className="CategoryIcon" />
                    <span>Horror</span>
                  </li>
                </ul>
              </div>
            </div>
            <button className="View-All">View All</button>
          </div>
          <div className="All_books_Show">
            <div className="flex gap-4 flex-wrap justify-start">
              {(filteredBooks.length > 0 ? filteredBooks : sharedData)
                .slice(0, 4)
                .map((items, i) => {
                  return (
                    <div className="col-2-books" key={i} id={items.id}>
                      <div className="CoverImg">
                        <img src={items.BookRecord.coverImage} alt="" />
                      </div>
                      <div className="book_details">
                        <h2>{items.BookRecord.title}</h2>
                        <h3>
                          by:
                          <span>{items.BookRecord.author}</span>
                        </h3>
                        <h3>
                          Date:
                          <span>{items.BookRecord.createdAt}</span>
                        </h3>
                        <button
                          onClick={() => navigate(`/pdfshow/${items.id}`)}
                          className="p-2 cursor-pointer bg-blue-700 mt-2 text-amber-100">
                          Read Now
                        </button>
                      </div>
                    </div>
                  )
                })}
            </div>
          </div>
        </div>

        {recentlyReadBooks.length > 0 && (
          <div className="bg-white  Continue_Reading shadow-[0px_5px_15px_rgba(0,0,0,0.35)] mt-4 p-5 rounded-2xl">
            <h1 className="text-2xl font-bold text-gray-800 mb-4">
              Continue Reading
            </h1>

            {recentlyReadBooks.map((resumeItem, i) => {
              return (
                <div className="space-y-4 mb-2" key={i} id={resumeItem}>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-gray-100 rounded-xl p-3">
                    <div className="text-black font-medium  text-lg sm:w-6">
                      {i + 1}
                    </div>

                    <img
                      src={resumeItem.BookRecord.coverImage}
                      className="w-full sm:w-24 h-40 sm:h-16 object-cover rounded-lg"
                      alt="thumbnail"
                    />

                    <div className="flex-1">
                      <h2 className="text-lg font-semibold text-gray-800">
                        {resumeItem.BookRecord.title}
                      </h2>
                      <p className="text-sm text-gray-500">
                        {new Date(
                          resumeItem.updatedAt.seconds * 1000
                        ).toLocaleDateString("en-US", {
                          day: "2-digit",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                      <p className="text-sm text-gray-500">
                        Page No {resumeItem.savePage}
                      </p>
                    </div>

                    <button
                      className="Resume-Reading-Btn"
                      onClick={() => navigate(`/pdfshow/${lastReadBook.id}`)}>
                      Resume
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
