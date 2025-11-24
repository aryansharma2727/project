import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useNavigate } from 'react-router-dom'
import BackButton from '../components/BackButton'

// Configuration for sections
const sectionsConfig = [
  { key: 'usTogether', title: 'US TOGETHER🧿🫂', count: 49, basePath: '/gallery/us-together', type: 'image', pngIndices: [49] },
  { key: 'myGallery', title: 'My Gallery♥💗🫶💘🩵♾', count: 78, basePath: '/gallery/my-single', type: 'image' },
  // myFavourite: some images are .png (12,13,27,28,29,30,31), rest are .jpg
  { key: 'myFavourite', title: 'My favourite cutiee♥💗🧿', count: 35, basePath: '/gallery/my-cutie', type: 'image', pngIndices: [12, 13, 27, 28, 29, 30, 31, 35] },
  { key: 'puchkuu', title: 'Something i Crave for u to Do🥹💗', count: 15, basePath: '/gallery/videos', type: 'video' },
]

const buildMediaArray = (section) => {
  const { count, basePath, type, exclude = [], pngIndices = [] } = section

  // Build list of numeric indices from 1..count, then filter excludes (for sections that need removals)
  const indices = Array.from({ length: count }, (_, i) => i + 1).filter((n) => !exclude.includes(n))

  return indices.map((n, idx) => {
    let ext = '.jpg'
    if (type === 'video') {
      ext = '.mp4'
    } else if (pngIndices.includes(n)) {
      ext = '.png'
    }
    return {
      id: idx + 1,
      src: `${basePath}/${n}${ext}`,
      type,
      title: `${section.title} ${n}`
    }
  })
}

const Page5 = () => {
  const navigate = useNavigate()
  const galleryRef = useRef(null)
  const [selected, setSelected] = useState(null) // { sectionKey, index }
  // YouTube player refs/state
  const ytPlayerRef = useRef(null)
  const YT_ID = '8SYPKQMW_2Q'
  const [ytReady, setYtReady] = useState(false)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(true)

  // Build media sections on render
  const sections = sectionsConfig.map((s) => ({ ...s, items: buildMediaArray(s) }))

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gallery-header', { y: -30, opacity: 0, duration: 0.8 })
      gsap.from('.section-title', { y: -10, opacity: 0, duration: 0.6, stagger: 0.1 })
      gsap.from('.media-card', { y: 20, opacity: 0, duration: 0.6, stagger: 0.03 })
    }, galleryRef)

    return () => ctx.revert()
  }, [])

  // YouTube iframe API: create player, autoplay muted, provide controls to unmute/play
  useEffect(() => {
    if (typeof window === 'undefined') return

    function createPlayer() {
      if (!window.YT || !window.YT.Player) return
      if (ytPlayerRef.current) return

      ytPlayerRef.current = new window.YT.Player('yt-player', {
        height: '0',
        width: '0',
        videoId: YT_ID,
        playerVars: {
          autoplay: 1,
          controls: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          mute: 1,
        },
        events: {
          onReady: (e) => {
            setYtReady(true)
            setIsMuted(true)
            try { e.target.playVideo() } catch (err) { /* ignore */ }
          },
          onStateChange: (e) => {
            setIsPlaying(e.data === window.YT.PlayerState.PLAYING)
          },
        },
      })
    }

    if (!window.YT) {
      const tag = document.createElement('script')
      tag.src = 'https://www.youtube.com/iframe_api'
      document.body.appendChild(tag)
      // API will call this global when ready
      window.onYouTubeIframeAPIReady = () => createPlayer()
    } else {
      createPlayer()
    }

    return () => {
      if (ytPlayerRef.current && ytPlayerRef.current.destroy) {
        ytPlayerRef.current.destroy()
        ytPlayerRef.current = null
      }
    }
  }, [])

  // Disable body scroll when modal is open, restore when closed
  useEffect(() => {
    if (selected) {
      document.body.style.overflow = 'hidden'
    } else {
      // clear inline style to avoid conflicting with other code
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [selected])

  // Ensure body overflow is restored if component unmounts unexpectedly
  useEffect(() => {
    return () => { document.body.style.overflow = '' }
  }, [])

  const openMedia = (sectionKey, index) => setSelected({ sectionKey, index })
  const closeMedia = () => setSelected(null)

  const navigateInSection = (dir) => {
    if (!selected) return
    const section = sections.find((s) => s.key === selected.sectionKey)
    const len = section.items.length
    let nextIndex = (selected.index + (dir === 'next' ? 1 : -1) + len) % len
    setSelected({ sectionKey: selected.sectionKey, index: nextIndex })
  }

  const getSelectedItem = () => {
    if (!selected) return null
    const section = sections.find((s) => s.key === selected.sectionKey)
    return section.items[selected.index]
  }

  return (
    <div ref={galleryRef} className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 p-8">
      <BackButton />
      <div className="max-w-7xl mx-auto">
        <div className="gallery-header text-center mb-8">
          <h1 className="text-5xl md:text-6xl font-extrabold text-rose-800 mb-2 serif">My Gallery</h1>
          <div className="text-3xl text-pink-500 mb-4">💕</div>
          <p className="text-lg text-rose-700">A collection of My favourite memories</p>
        </div>

        {/* YouTube player controls: autoplay muted on load, allow unmute/play */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="bg-white/80 px-4 py-2 rounded-full shadow-md flex items-center gap-3">
            <div className="text-sm font-medium text-rose-700">Playing: Tum Ho Toh</div>
            <button
              className="px-3 py-1 bg-rose-500 text-white rounded-md text-sm"
              onClick={() => {
                if (!ytPlayerRef.current) return
                if (isPlaying) {
                  ytPlayerRef.current.pauseVideo()
                } else {
                  ytPlayerRef.current.playVideo()
                }
              }}
            >
              {isPlaying ? 'Pause' : 'Play'}
            </button>
            <button
              className="px-3 py-1 bg-pink-100 text-rose-700 rounded-md text-sm"
              onClick={() => {
                if (!ytPlayerRef.current) return
                if (isMuted) {
                  ytPlayerRef.current.unMute()
                  setIsMuted(false)
                } else {
                  ytPlayerRef.current.mute()
                  setIsMuted(true)
                }
              }}
            >
              {isMuted ? 'Unmute' : 'Mute'}
            </button>
          </div>
        </div>

        {/* hidden div for YT player iframe (size 0) */}
        <div id="yt-player" style={{ width: 0, height: 0, overflow: 'hidden' }} />

        {sections.map((section) => (
          <section key={section.key} className="mb-12">
            <h2 className="section-title text-2xl md:text-3xl font-semibold text-rose-800 mb-4">{section.title}</h2>

            <div className={`grid ${section.type === 'video' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'} gap-4 md:gap-6`}>
              {section.items.map((item, idx) => (
                <div key={item.id} className={`media-card group relative rounded-xl shadow-lg cursor-pointer transition-transform duration-300 hover:scale-105 bg-white flex items-center justify-center p-2 ${section.type === 'video' ? 'h-72' : ''}`} onClick={() => openMedia(section.key, idx)}>
                  {item.type === 'image' ? (
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-105"
                      onError={(e) => { e.target.src = `https://via.placeholder.com/400x300?text=${encodeURIComponent(item.title)}` }}
                    />
                  ) : (
                    <div className="w-full h-full bg-black flex items-center justify-center p-2">
                      <video src={item.src} className="w-full h-full object-contain" muted playsInline onError={(e) => { /* fallback handled in modal */ }} />
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="bg-rose-500/90 text-white p-2 rounded-full">▶</div>
                      </div>
                    </div>
                  )}
                  {/* hover overlay removed per user request */}
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Modal for selected media */}
        {selected && (
          <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4 pointer-events-auto" onClick={closeMedia} onWheel={(e) => e.stopPropagation()}>
            <div className="relative max-w-5xl w-full h-full flex items-center justify-center pointer-events-auto" onClick={(e) => e.stopPropagation()} onWheel={(e) => e.stopPropagation()}>
              <button className="absolute top-4 right-4 text-white bg-rose-500 rounded-full p-3 hover:bg-rose-600 transition-colors z-10" onClick={closeMedia}>✕</button>

              {(() => {
                const item = getSelectedItem()
                if (!item) return null
                if (item.type === 'image') {
                  return (
                    <img src={item.src} alt={item.title} className="max-w-full max-h-[85vh] object-contain rounded-lg" onError={(e) => { e.target.src = `https://via.placeholder.com/900x700?text=${encodeURIComponent(item.title)}` }} />
                  )
                }

                return (
                  <video src={item.src} controls autoPlay className="max-w-full max-h-[85vh] rounded-lg bg-black" onError={(e) => { /* show fallback text */ }} />
                )
              })()}

              <button className="absolute left-4 top-1/2 -translate-y-1/2 bg-rose-500/80 hover:bg-rose-600 text-white rounded-full p-3 transition-colors" onClick={() => navigateInSection('prev')}>‹</button>
              <button className="absolute right-4 top-1/2 -translate-y-1/2 bg-rose-500/80 hover:bg-rose-600 text-white rounded-full p-3 transition-colors" onClick={() => navigateInSection('next')}>›</button>

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm">
                {selected.index + 1} / {sections.find((s) => s.key === selected.sectionKey).items.length}
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-center gap-4 mt-8">
          <button onClick={() => navigate('/page4')} className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg transition-all duration-300 transform hover:scale-105">Back</button>
          <button onClick={() => navigate('/page6')} className="bg-pink-500 hover:bg-pink-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg transition-all duration-300 transform hover:scale-105">Flashback Memories</button>
        </div>
      </div>
    </div>
  )
}

export default Page5
