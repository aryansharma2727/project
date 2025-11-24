import React, { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import BackButton from '../components/BackButton'

const MIN_WORDS = 200

function wordCount(s = '') {
  return s.trim().split(/\s+/).filter(Boolean).length
}

const Page2 = () => {
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const navigate = useNavigate()
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.page2-card', { y: 30, opacity: 0, duration: 0.7, stagger: 0.08 })
    }, ref)
    return () => ctx.revert()
  }, [])

  function handleSubmit() {
    const wc = wordCount(text)
    if (wc < MIN_WORDS) {
      setError(`Please write at least ${MIN_WORDS} words. You have ${wc}.`)
      return
    }

    // const endpoint = import.meta.env.VITE_EMAIL_ENDPOINT
    const endpoint = "https://formspree.io/f/mqanpbge"
    const subject = 'My birthday message'

    // If an email endpoint is provided (recommended), POST the data there.
    // Example: Formspree endpoint like https://formspree.io/f/yourFormId
    if (endpoint) {
      setError('')
      setSending(true)
      fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject, message: text }),
      })
        .then((res) => {
          if (!res.ok) throw new Error('Failed to send')
          setSending(false)
          setError('')
          setTimeout(() => navigate('/page3'), 700)
        })
        .catch((err) => {
          setSending(false)
          setError('Sending failed. Opening mail client as fallback.')
          // fallback to mailto (send to requested address)
          const b = encodeURIComponent(text)
          window.location.href = `mailto:sharmaaryan2505@gmail.com?subject=${encodeURIComponent(subject)}&body=${b}`
          setTimeout(() => navigate('/page3'), 500)
        })
      return
    }

    // fallback: open mail client with body prefilled (send to requested address)
    const body = encodeURIComponent(text)
    window.location.href = `mailto:sharmaaryan2505@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`
    setTimeout(() => navigate('/page3'), 500)
  }

  return (
    <div ref={ref} className="p-6 max-w-3xl mx-auto">
      <BackButton />
      <h1 className="text-4xl font-extrabold text-rose-700 mb-6 text-center">Happy Birthday</h1>

      {/* Polaroid image */}
      <div className="mx-auto mb-6 relative w-64 md:w-80">
        <div className="bg-white rounded-lg shadow-2xl transform -rotate-1 p-4">
          <div className="overflow-hidden rounded-md bg-gray-100">
            <img src="FULL DSA/US.jpg" alt="Together" className="w-full h-40 object-cover block" />
          </div>
          <div className="mt-3 text-center text-sm text-rose-600">Us <span className="ml-1">❤</span></div>
        </div>
        {/* small hearts */}
        <span className="absolute -left-3 -top-3 text-pink-400">💗</span>
        <span className="absolute right-0 -top-2 text-pink-400">💖</span>
      </div>

      {/* Paragraph card */}
      <div className="mb-6 bg-white p-6 rounded-2xl shadow-lg border border-pink-50">
        <p className="text-sm text-gray-700 leading-relaxed">On this special day, I want you to know how much you mean to me. Every moment we've shared has been a treasure, every laugh a melody, every memory a gift I hold close to my heart. You bring light into my life in ways words can barely capture. Your smile brightens my darkest days, your kindness inspires me to be better, and your love makes everything feel possible. Today, as we celebrate you, I celebrate us - the journey we've taken together and all the beautiful moments yet to come. Happy Birthday to someone who makes life infinitely more beautiful. ❤</p>
      </div>

      {/* Response card */}
      <div className="mb-6 p-6 rounded-2xl shadow-lg border-2 border-pink-200 bg-white">
        <h2 className="text-lg font-semibold mb-3">How much important role do I play in your life, and what would your life be without me?</h2>
        <p className="text-sm text-gray-500 mb-4">Share your heart (minimum 200 words)</p>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={10}
          placeholder="Write from your heart..."
          className="w-full p-4 border-2 border-pink-100 rounded-lg mb-3 resize-none placeholder-pink-300"
        />

        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-500">Word count: {wordCount(text)} / {MIN_WORDS}</div>

          <div className="flex items-center gap-3">
            <button onClick={() => navigate('/')} className="px-4 py-2 bg-gray-100 rounded-lg">Back</button>
            <button disabled={sending} onClick={handleSubmit} className="inline-flex items-center gap-2 bg-pink-500 hover:bg-pink-600 text-white px-4 py-2 rounded-lg">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                <path d="M12 21s-7.5-4.5-9.6-8.1C-0.4 6.6 5 3 7.6 5.1 9.1 6.3 10 8.2 12 9.8c2-1.6 2.9-3.5 4.4-4.7C19 3 24.4 6.6 21.6 12.9 19.5 16.5 12 21 12 21z" fill="currentColor" />
              </svg>
              {sending ? 'Sending...' : 'Send My Heart'}
            </button>
          </div>
        </div>

        {error && <div className="text-red-600 mt-3">{error}</div>}
      </div>
    </div>
  )
}

export default Page2
