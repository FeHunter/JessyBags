import { useEffect, useState } from "react"

function parseDate(expires_at) {
  if (!expires_at) return 0

  return new Date(
    expires_at.endsWith("Z") ? expires_at : expires_at + "Z"
  ).getTime()
}

export default function Countdown({ expires_at }) {
  function getTimeLeft() {
    const now = Date.now()
    const target = parseDate(expires_at)
    const difference = target - now

    if (difference <= 0) {
      return { minutes: 0, seconds: 0, finished: true }
    }

    return {
      minutes: Math.floor(difference / (1000 * 60)),
      seconds: Math.floor((difference / 1000) % 60),
      finished: false
    }
  }

  const [timeLeft, setTimeLeft] = useState(getTimeLeft())

  useEffect(() => {
    const interval = setInterval(() => {
      const updated = getTimeLeft()
      setTimeLeft(updated)

      if (updated.finished) {
        clearInterval(interval)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [expires_at])

  return (
    <div>
      {String(timeLeft.minutes).padStart(2, "0")}:
      {String(timeLeft.seconds).padStart(2, "0")}
    </div>
  )
}