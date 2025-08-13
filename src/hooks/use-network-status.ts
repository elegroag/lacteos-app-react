import { useEffect, useRef, useState } from "react"

export type NetworkStatus = "online" | "offline" | "connecting"

export function useNetworkStatus() {
  const [status, setStatus] = useState<NetworkStatus>(navigator.onLine ? "connecting" : "offline")
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    const onOnline = () => {
      // Mostrar un estado de "conectando" breve para animación
      setStatus("connecting")
      if (timerRef.current) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => {
        setStatus("online")
      }, 1200)
    }

    const onOffline = () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
      setStatus("offline")
    }

    window.addEventListener("online", onOnline)
    window.addEventListener("offline", onOffline)

    // Al montar, si ya está online mostramos breve "connecting" y pasamos a "online"
    if (navigator.onLine) {
      if (timerRef.current) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => {
        setStatus("online")
      }, 900)
    }

    return () => {
      window.removeEventListener("online", onOnline)
      window.removeEventListener("offline", onOffline)
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [])

  return {
    status,
    isOnline: status === "online",
  }
}
