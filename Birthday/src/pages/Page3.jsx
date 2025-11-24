import React, { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { useNavigate } from 'react-router-dom'
import BackButton from '../components/BackButton'

const videoList = [
  { id: 1, src: 'FULL DSA/1.mp4'  },
  { id: 2, src: 'FULL DSA/2.mp4' },
  { id: 3, src: 'FULL DSA/3.mp4'},
  { id: 4, src: 'FULL DSA/4.mp4' },
  { id: 5, src: 'FULL DSA/5.mp4' },
  { id: 6, src: 'FULL DSA/6.mp4' },
  { id: 7, src: 'FULL DSA/7.mp4' },
  { id: 8, src: 'FULL DSA/8.mp4' },
  { id: 9, src: 'FULL DSA/9.mp4' },
  { id: 10, src: 'FULL DSA/10.mp4' },
  { id: 11, src: 'FULL DSA/11.mp4' },
  { id: 12, src: 'FULL DSA/12.mp4' },
  { id: 13, src: 'FULL DSA/13.mp4' },
  { id: 14, src: 'FULL DSA/14.mp4' },
  { id: 15, src: 'FULL DSA/15.mp4' },
  { id: 16, src: 'FULL DSA/16.mp4' },
  { id: 17, src: 'FULL DSA/17.mp4' },
  { id: 18, src: 'FULL DSA/18.mp4' },

]

const Page3 = () => {
  const navigate = useNavigate()
  const ref = useRef(null)
  const videoRef = useRef(null)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.video-carousel', { y: 30, opacity: 0, duration: 0.7 })
    }, ref)
    return () => ctx.revert()
  }, [])

  useEffect(() => {
    // Animate video card when index changes
    gsap.fromTo('.video-card', 
      { scale: 0.9, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' }
    )
    // Auto-play video when index changes
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  }, [currentIndex])

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % videoList.length)
  }

  const handlePrev = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    setCurrentIndex((prev) => (prev - 1 + videoList.length) % videoList.length)
  }

  const currentVideo = videoList[currentIndex]

  return (
    <div ref={ref} className="min-h-screen flex flex-col">
      <BackButton />
      <h1 className="text-5xl font-extrabold text-rose-800 mb-2 text-center serif pt-4">Our Special Moments</h1>
      <div className="text-center text-pink-500 mb-4">❤</div>

      <div className="video-carousel relative flex-1">
        {/* Video Card */}
        <div className="video-card card-romantic overflow-hidden rounded-xl shadow-lg h-[calc(100vh-12rem)]">
          <div className="relative h-full">
            <video 
              ref={videoRef}
              src={currentVideo.src}
              className="w-full h-full object-contain bg-black" 
              onEnded={() => {
                setIsPlaying(false);
                handleNext();
              }}
            />
          </div>

          <div className="flex items-center justify-between p-6 bg-white">
            <div className="text-xl font-medium serif">{currentVideo.title}</div>
            <button className="text-pink-500 text-2xl">❤</button>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={handlePrev}
            className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Previous
          </button>

          <div className="text-rose-800 font-semibold text-lg">
            {currentIndex + 1} / {videoList.length}
          </div>

          <button
            onClick={handleNext}
            className="bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-full font-semibold shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
          >
            Next
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 18l6-6-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-6">
          {videoList.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-rose-500 w-8' 
                  : 'bg-rose-200 hover:bg-rose-300'
              }`}
            />
          ))}
        </div>

        {/* Next Page Button */}
        <div className="flex justify-center mt-8">
          <button
            onClick={() => navigate('/page4')}
            className="bg-rose-500 hover:bg-rose-600 text-white px-8 py-4 rounded-full font-semibold shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center gap-3"
          >
             Excited for Birthday wish
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Page3
