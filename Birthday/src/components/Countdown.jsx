import React, { useEffect, useState } from 'react'

function getTimeRemaining(targetDate) {
  const total = Date.parse(targetDate) - Date.parse(new Date())
  const seconds = Math.floor((total / 1000) % 60)
  const minutes = Math.floor((total / 1000 / 60) % 60)
  const hours = Math.floor((total / (1000 * 60 * 60)) % 24)
  const days = Math.floor(total / (1000 * 60 * 60 * 24))
  return { total, days, hours, minutes, seconds }
}

const Countdown = ({ target }) => {
  const [time, setTime] = useState(getTimeRemaining(target))

  useEffect(() => {
    const id = setInterval(() => {
      setTime(getTimeRemaining(target))
    }, 1000)
    return () => clearInterval(id)
  }, [target])

  if (time.total <= 0) {
    return <div className="text-2xl font-semibold">It's here! 🎉</div>
  }

  return (
    <div className="flex gap-6 text-center">
      <div className="p-6 bg-white/90 rounded-2xl shadow-lg">
        <div className="text-4xl md:text-5xl font-bold text-rose-600">{time.days}</div>
        <div className="text-sm md:text-base mt-1 text-rose-500 font-medium">Days</div>
      </div>
      <div className="p-6 bg-white/90 rounded-2xl shadow-lg">
        <div className="text-4xl md:text-5xl font-bold text-rose-600">{time.hours}</div>
        <div className="text-sm md:text-base mt-1 text-rose-500 font-medium">Hours</div>
      </div>
      <div className="p-6 bg-white/90 rounded-2xl shadow-lg">
        <div className="text-4xl md:text-5xl font-bold text-rose-600">{time.minutes}</div>
        <div className="text-sm md:text-base mt-1 text-rose-500 font-medium">Minutes</div>
      </div>
      <div className="p-6 bg-white/90 rounded-2xl shadow-lg">
        <div className="text-4xl md:text-5xl font-bold text-rose-600">{time.seconds}</div>
        <div className="text-sm md:text-base mt-1 text-rose-500 font-medium">Seconds</div>
      </div>
    </div>
  )
}

export default Countdown
