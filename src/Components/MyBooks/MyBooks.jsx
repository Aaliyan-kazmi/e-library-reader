import React from "react"

export default function MyBooks({ userName, sharedData, loading }) {
  const recentlyReadBooks = sharedData
    .filter((book) => book.savePage > 0)
    .sort((a, b) => b.savePage - a.savePage)
  return (
    <div className="Custom_Container p-5  mybooks">
      <h1 className="text-2xl font-bold text-blue-700">My Books:</h1>
      {recentlyReadBooks.length > 0 ? (
        <div className="bg-white Continue_Reading shadow-[0px_5px_15px_rgba(0,0,0,0.35)] mt-4 p-5 rounded-2xl">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Continue Reading
          </h1>

          {recentlyReadBooks.map((resumeItem, i) => (
            <div className="space-y-4 mb-2" key={i}>
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 bg-gray-100 rounded-xl p-3">
                <div className="text-black font-medium text-lg sm:w-6">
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
                    {resumeItem.BookRecord.author}
                  </p>

                  <p className="text-sm text-gray-500">
                    Page No {resumeItem.savePage}
                  </p>
                </div>

                <button
                  className="Resume-Reading-Btn"
                  onClick={() => navigate(`/pdfshow/${resumeItem.id}`)}>
                  Resume
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <h2 className="text-white text-xl mt-4 text-center">No Data</h2>
      )}
    </div>
  )
}
