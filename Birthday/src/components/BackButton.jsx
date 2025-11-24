import React from 'react'
import { useNavigate } from 'react-router-dom'

const BackButton = ({ className = '' }) => {
  const navigate = useNavigate()

  const goBack = () => {
    // try history back first
    if (window.history.length > 1) navigate(-1)
    else navigate('/')
  }

  return (
    <button
      onClick={goBack}
      aria-label="Go back"
      className={`fixed left-4 top-4 z-50 bg-white/90 backdrop-blur-md border border-rose-200 text-rose-600 hover:bg-white px-3 py-2 rounded-full shadow-lg focus:outline-none focus:ring-2 focus:ring-rose-300 ${className}`}
    >
      ‹ Back
    </button>
  )
}

export default BackButton
