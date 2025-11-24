
import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import BackButton from '../components/BackButton'

const buildItems = (basePath, count) =>
  Array.from({ length: count }, (_, i) => {
    const n = i + 1
    return {
      id: n,
      src: `${basePath}/${n}.jpg`,
      type: 'image',
      title: `My Old ${n}`,
    }
  })

const Page6 = () => {
  const galleryRef = useRef(null)
  const [selected, setSelected] = useState(null)

  const basePath = '/gallery/my-old'
  const count = 61
  const items = buildItems(basePath, count)

  useEffect(() => {
    // ensure page starts at top when navigated to
    if (typeof window !== 'undefined') {
      try { window.scrollTo({ top: 0, left: 0, behavior: 'auto' }) } catch (e) { window.scrollTo(0, 0) }
    }

    const ctx = gsap.context(() => {
      gsap.from('.gallery-header', { y: -30, opacity: 0, duration: 0.8 })
      gsap.from('.section-title', { y: -10, opacity: 0, duration: 0.6, stagger: 0.1 })
      gsap.from('.media-card', { y: 20, opacity: 0, duration: 0.6, stagger: 0.03 })
    }, galleryRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    if (selected) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [selected])

  const openMedia = (index) => setSelected(index)
  const closeMedia = () => setSelected(null)

  const navigateInSection = (dir) => {
    if (selected === null) return
    const len = items.length
    let nextIndex = (selected + (dir === 'next' ? 1 : -1) + len) % len
    setSelected(nextIndex)
  }

  const getSelectedItem = () => (selected === null ? null : items[selected])

  return (
    <div ref={galleryRef} className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-8">
      <BackButton />
      <div className="max-w-6xl mx-auto">
        <div className="gallery-header text-center mb-8">
          <h1 className="text-4xl font-extrabold text-indigo-800 mb-2">Flashback Memories🥹🫀</h1>
            <p className="text-lg text-indigo-600">A collection of moments that made me who I am today🫶🏻💌</p>
        </div>

        <section className="mb-12">
          <h2 className="section-title text-2xl font-semibold text-indigo-800 mb-4">The Gia goyal I fell in love with🥹❤💗</h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className="media-card group relative rounded-xl shadow-lg cursor-pointer transition-transform duration-300 hover:scale-105 bg-white flex items-center justify-center p-2"
                onClick={() => openMedia(idx)}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-105"
                  onError={(e) => { e.target.src = `https://via.placeholder.com/600x450?text=${encodeURIComponent(item.title)}` }}
                />
              </div>
            ))}
          </div>
        </section>

        {selected !== null && (
          <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4" onClick={closeMedia} onWheel={(e) => e.stopPropagation()}>
            <div className="relative max-w-5xl w-full h-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
              <button className="absolute top-4 right-4 text-white bg-indigo-600 rounded-full p-3 hover:bg-indigo-700 transition-colors z-10" onClick={closeMedia}>✕</button>

              {(() => {
                const item = getSelectedItem()
                if (!item) return null
                return (
                  <img src={item.src} alt={item.title} className="max-w-full max-h-[85vh] object-contain rounded-lg" onError={(e) => { e.target.src = `https://via.placeholder.com/900x700?text=${encodeURIComponent(item.title)}` }} />
                )
              })()}

              <button className="absolute left-4 top-1/2 -translate-y-1/2 bg-indigo-600/80 hover:bg-indigo-700 text-white rounded-full p-3 transition-colors" onClick={() => navigateInSection('prev')}>‹</button>
              <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-indigo-600/80 hover:bg-indigo-700 text-white rounded-full p-3 transition-colors" onClick={() => navigateInSection('next')}>›</button>

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
                {selected + 1} / {items.length}
              </div>
            </div>
          </div>
        )}

        <footer className="text-center mt-12">
          <div className="text-2xl font-bold text-rose-700 mb-4">PLEASE RETURN ME THIS GIA GOYAL</div>
          <div className="text-3xl">😭🙏💔🥺💌</div>
        </footer>
      </div>
    </div>
  )
}

export default Page6
