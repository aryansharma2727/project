import React, { useState, useRef, useEffect } from 'react'
import Countdown from '../components/Countdown'
import BackButton from '../components/BackButton'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ToastContainer, toast, Bounce } from 'react-toastify';
const ACCEPTED_ANSWERS = [
    '27 nov',
    '27th november',
    'november 27',
    '27 november',
    '27th nov',
]

const normalize = (s) => s.trim().toLowerCase()

const FloatingHearts = () => {
    const hearts = [
        { id: 1, emoji: '💗', className: 'heart-1', size: 48, floatDur: 6, beatDur: 1.1 },
        { id: 2, emoji: '💖', className: 'heart-2', size: 44, floatDur: 8, beatDur: 1.2 },
        { id: 3, emoji: '💞', className: 'heart-3', size: 42, floatDur: 7, beatDur: 0.95 },
        { id: 4, emoji: '💓', className: 'heart-4', size: 50, floatDur: 9, beatDur: 1.05 },
        { id: 5, emoji: '💕', className: 'heart-5', size: 40, floatDur: 6.5, beatDur: 0.9 },
        { id: 6, emoji: '❣️', className: 'heart-6', size: 56, floatDur: 8.5, beatDur: 1.15 },
        { id: 7, emoji: '❤️', className: 'heart-7', size: 34, floatDur: 7.5, beatDur: 1.0 },
        { id: 8, emoji: '💘', className: 'heart-8', size: 44, floatDur: 7.5, beatDur: 1.0 },
    ]

    return (
        <div aria-hidden className="pointer-events-none">
            {hearts.map((h) => (
                <motion.span
                    key={h.id}
                    className={`heart ${h.className}`}
                    style={{ fontSize: h.size }}
                    animate={{ y: [0, -18, 0], scale: [1, 1.15, 1] }}
                    transition={{ y: { duration: h.floatDur, repeat: Infinity, ease: 'easeInOut' }, scale: { duration: h.beatDur, repeat: Infinity, ease: 'easeInOut', repeatType: 'reverse' } }}
                >
                    {h.emoji}
                </motion.span>
            ))}
        </div>
    )
}

const Page1 = () => {
    
    const [showQuestion, setShowQuestion] = useState(false)
    const [answer, setAnswer] = useState('')
    const [error, setError] = useState('')
    const navigate = useNavigate()
    const containerRef = useRef(null)
    const heartsRef = useRef([])
    const fireworksCanvasRef = useRef(null)
    const [showFireworks, setShowFireworks] = useState(false)
    const fireworksAudioRef = useRef(null)
    const [audioBlocked, setAudioBlocked] = useState(false)

    // Fireworks canvas animation lifecycle
    useEffect(() => {
        if (!showFireworks) return
        const canvas = fireworksCanvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext('2d')
        let w = canvas.width = window.innerWidth
        let h = canvas.height = window.innerHeight

        const rand = (a, b) => Math.random() * (b - a) + a

        let particles = []
        // richer color palette
        const colors = ['#ff3366', '#ffcc00', '#66ffcc', '#9966ff', '#ff6699', '#66a3ff', '#ffd27f', '#7effc7']

        // create a larger, more intense burst
        function createBurst(x, y) {
            const count = Math.floor(rand(40, 80))
            for (let i = 0; i < count; i++) {
                const angle = Math.random() * Math.PI * 2
                const speed = rand(3, 12)
                particles.push({
                    x,
                    y,
                    vx: Math.cos(angle) * speed,
                    vy: Math.sin(angle) * speed,
                    life: rand(50, 120),
                    age: 0,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    size: rand(2.5, 5),
                })
            }
        }

        function resize() {
            w = canvas.width = window.innerWidth
            h = canvas.height = window.innerHeight
        }
        window.addEventListener('resize', resize)

        let particlesRAF
        function loop() {
            ctx.clearRect(0, 0, w, h)
            // more frequent bursts for higher intensity
            if (Math.random() < 0.35) {
                createBurst(rand(w * 0.15, w * 0.85), rand(h * 0.12, h * 0.5))
            }

            for (let i = particles.length - 1; i >= 0; i--) {
                const p = particles[i]
                p.vy += 0.12 // stronger gravity for faster fall
                p.vx *= 0.995
                p.vy *= 0.995
                p.x += p.vx
                p.y += p.vy
                p.age++
                const t = p.age / p.life
                const alpha = Math.max(1 - t, 0)
                ctx.beginPath()
                // draw small glow by using shadow
                ctx.save()
                ctx.fillStyle = p.color
                ctx.globalAlpha = alpha
                ctx.shadowColor = p.color
                ctx.shadowBlur = 6
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
                ctx.fill()
                ctx.restore()
                if (p.age >= p.life) particles.splice(i, 1)
            }

            particlesRAF = requestAnimationFrame(loop)
        }

        // start with several (now more intense) bursts
        for (let i = 0; i < 12; i++) {
            createBurst(rand(w * 0.1, w * 0.9), rand(h * 0.12, h * 0.5))
        }
        loop()

        // stop after ~3 seconds
        const stopTimer = setTimeout(() => {
            cancelAnimationFrame(particlesRAF)
            particles = []
            ctx.clearRect(0, 0, w, h)
        }, 3000 + 400)

        return () => {
            clearTimeout(stopTimer)
            cancelAnimationFrame(particlesRAF)
            window.removeEventListener('resize', resize)
            if (ctx) ctx.clearRect(0, 0, w, h)
        }
    }, [showFireworks])

    // Helper to cleanup audio reference
    function audioRefCleanup(a) {
        try {
            if (a) {
                if (a.pause) a.pause()
                a.currentTime = 0
            }
        } catch (e) {
            // ignore
        }
    }

    useEffect(() => {
        // entrance animation
        const ctx = gsap.context(() => {
            gsap.from('.heart', { y: -20, opacity: 0, stagger: 0.08, duration: 0.8 })
            gsap.from('.w-28', { y: 30, opacity: 0, stagger: 0.06, duration: 0.8 })
            gsap.from('.text-7xl', { y: -40, opacity: 0, duration: 0.9 })
            gsap.from('.bg-pink-600', { scale: 0.95, opacity: 0, duration: 0.6 })
        }, containerRef)

        return () => ctx.revert()
    }, [])

    function checkAnswer() {
        const n = normalize(answer)
        if (ACCEPTED_ANSWERS.includes(n)) {
            // heart burst effect
            gsap.to('.heart', { scale: 1.4, opacity: 1, yoyo: true, repeat: 1, duration: 0.25, stagger: 0.03 })
            gsap.to('.heart', { x: 'random(-30,30)', y: 'random(-50,50)', rotation: 'random(-30,30)', duration: 0.9, stagger: 0.02 })
            // small delay so user sees burst
            setTimeout(() => navigate('/page2'), 600)
        } else {
            toast.error('Sorry!! Wrong Answer', {
                position: "top-right",
                autoClose: 1500,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "light",
                transition: Bounce,
            });
        }
    }

    return (

        <div ref={containerRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
            <FloatingHearts ref={heartsRef} />
<ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
    />
        <BackButton />
        {showFireworks && (
            <>
                <canvas ref={fireworksCanvasRef} className="fixed inset-0 z-50 pointer-events-none" />
                <audio id="fireworks-audio" src="https://actions.google.com/sounds/v1/ambiences/fireworks.ogg" preload="auto" crossOrigin="anonymous" />
            </>
        )}
        {/* explicit enable sound CTA when playback is blocked */}
        {audioBlocked && (
            <div className="fixed inset-0 z-60 flex items-center justify-center pointer-events-auto">
                <div className="bg-white/95 p-6 rounded-xl shadow-xl flex flex-col items-center gap-3">
                    <div className="text-lg font-semibold text-rose-700">Audio blocked</div>
                    <div className="text-sm text-gray-600">Tap the button to enable sound for this page</div>
                    <div className="flex gap-3 mt-2">
                        <button className="px-4 py-2 bg-rose-500 text-white rounded-md" onClick={() => {
                            // try to play/create audio again on explicit action
                            const SOUND_URL = 'https://actions.google.com/sounds/v1/ambiences/fireworks.ogg'
                            try {
                                const audio = new Audio(SOUND_URL)
                                audio.volume = 0.95
                                audioRefCleanup(fireworksAudioRef.current)
                                fireworksAudioRef.current = audio
                                audio.play().then(() => {
                                    setAudioBlocked(false)
                                }).catch(() => {
                                    try { toast.error('Unable to play audio. Check browser settings.') } catch (e) {}
                                })
                            } catch (e) {
                                try { toast.error('Unable to play audio. Check browser settings.') } catch (err) {}
                            }
                        }}>Enable Sound</button>
                        <button className="px-4 py-2 bg-gray-100 rounded-md" onClick={() => setAudioBlocked(false)}>Dismiss</button>
                    </div>
                </div>
            </div>
        )}
        <div className="w-full max-w-5xl text-center px-6 py-12">
                <h1 className="text-7xl md:text-8xl font-serif font-extrabold text-rose-800 drop-shadow-sm">Happy Birthday</h1>
                <div className="mt-4 mb-8 text-4xl text-pink-500">❤</div>

                <div className="flex justify-center items-center mt-16">
                    <Countdown target={new Date('2025-11-27T00:00:00')} />
                </div>

                <div className="mt-10">
                    <motion.button
                        onClick={() => {
                            // Attempt to play audio synchronously using the Audio constructor (most reliable on click)
                            const SOUND_URL = 'https://actions.google.com/sounds/v1/ambiences/fireworks.ogg'
                            try {
                                const audio = new Audio(SOUND_URL)
                                audio.volume = 0.95
                                audioRefCleanup(fireworksAudioRef.current)
                                fireworksAudioRef.current = audio
                                const playPromise = audio.play()
                                if (playPromise && typeof playPromise.catch === 'function') {
                                    playPromise.catch(() => {
                                        // playback was blocked — show explicit enable button
                                        setAudioBlocked(true)
                                        try { toast.info('Audio blocked. Tap "Enable Sound" to allow sound for this page.') } catch (e) {}
                                    })
                                }
                            } catch (err) {
                                // fallback: show blocked UI
                                setAudioBlocked(true)
                            }

                            // show fireworks canvas
                            setShowFireworks(true)

                            // run fireworks for ~3.5s then hide and reveal question
                            setTimeout(() => {
                                setShowFireworks(false)
                                // pause/stop audio if still playing
                                if (fireworksAudioRef.current) {
                                    try { fireworksAudioRef.current.pause(); fireworksAudioRef.current.currentTime = 0 } catch (e) {}
                                    fireworksAudioRef.current = null
                                }
                                setShowQuestion(true)
                                setAudioBlocked(false)
                            }, 3500)
                        }}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        className="bg-pink-600 text-white px-12 md:px-20 py-4 rounded-full text-xl md:text-2xl font-semibold shadow-2xl"
                    >
                        OPEN FOR BIRTHDAY SURPRISE   
                    </motion.button>
                </div>

                {showQuestion && (
                    <div className="mt-8 mx-auto max-w-2xl bg-white/95 p-8 rounded-3xl shadow-xl border border-pink-100">
                        <h2 className="text-3xl md:text-4xl font-semibold mb-6 serif text-rose-800">What is the most important day of my life?</h2>

                        <div className="mb-4">
                            <input
                                aria-label="answer"
                                value={answer}
                                onChange={(e) => setAnswer(e.target.value)}
                                placeholder="Enter the special date..."
                                className="my-input w-full p-4 text-lg rounded-xl border-2 border-pink-300 placeholder-pink-300 focus:outline-none focus:ring-2 focus:ring-pink-200 bg-white"
                            />
                        </div>

                        <div className="flex flex-col gap-3">
                            <button onClick={checkAnswer} className="w-full inline-flex items-center justify-center gap-3 bg-pink-500 hover:bg-pink-600 text-white py-3 rounded-xl text-lg font-medium">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
                                    <path d="M12 21s-7.5-4.5-9.6-8.1C-0.4 6.6 5 3 7.6 5.1 9.1 6.3 10 8.2 12 9.8c2-1.6 2.9-3.5 4.4-4.7C19 3 24.4 6.6 21.6 12.9 19.5 16.5 12 21 12 21z" fill="currentColor" />
                                </svg>
                                Submit
                            </button>

                            <button onClick={() => setShowQuestion(false)} className="w-full py-3 rounded-xl bg-gray-100 text-gray-700">Hide</button>
                        </div>

                        {error && <div className="mt-3 text-red-600">{error}</div>}
                    </div>
                )}
            </div>

            <style>{`
        .heart { position: absolute; opacity: .95; will-change: transform; }
        .heart-1 { left: 6%; top: 8%; }
        .heart-2 { right: 8%; top: 10%; }
        .heart-3 { left: 20%; bottom: 18%; }
        .heart-4 { right: 18%; bottom: 22%; }
        .heart-5 { left: 40%; top: 6%; }
        .heart-6 { right: 38%; top: 20%; }
        .heart-7 { left: 12%; bottom: 30%; }
      `}</style>
        </div>
    )
}

export default Page1
