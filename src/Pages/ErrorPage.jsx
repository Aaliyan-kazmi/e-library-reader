import React from "react"
import { useNavigate } from "react-router-dom"

export default function ErrorPage() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      {/* Big 403 code */}
      <h1 className="text-7xl font-extrabold text-red-600 mb-4">403</h1>

      {/* Access Denied message */}
      <p className="text-xl text-gray-700 mb-8 text-center">
        Oops! You don’t have permission to access this page.
      </p>

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          onClick={() => navigate(-1)}
          className="px-5 py-2 rounded-md border border-gray-300 text-gray-800 hover:bg-gray-100 transition">
          Go Back
        </button>

        <button
          onClick={() => navigate("/")}
          className="px-5 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition">
          Home
        </button>
      </div>
    </div>
  )
}
