"use client"

import { useState, useEffect } from "react"
import { Clock } from "lucide-react"

export function LiveClock() {
  const [time, setTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
  }

  return (
    <div className="flex items-center gap-3 bg-white/10 backdrop-blur-xl rounded-xl px-4 py-2 border border-white/20">
      <Clock className="w-5 h-5 text-white" />
      <div className="text-right">
        <div className="text-white font-bold text-lg font-mono">{formatTime(time)}</div>
        <div className="text-white/70 text-xs">{formatDate(time)}</div>
      </div>
    </div>
  )
}
