import React, { useEffect } from "react"
import { useHistory, useLocation } from "react-router-dom"

const AndroidBackHandler: React.FC = () => {
  const history = useHistory()
  const location = useLocation()

  useEffect(() => {
    const handler = (ev: any) => {
      ev.detail.register(10, async () => {
        // Si hay historial previo y no estamos en login, vuelve atrás
        if (window.history.length > 1 && location.pathname !== "/login") {
          history.goBack()
          return
        }
        // En raíz o login: intenta salir de la app (si el plugin está disponible)
        try {
          const mod = await import("@capacitor/app")
          // @ts-ignore - evitar TS si no hay tipos
          await mod.App.exitApp()
        } catch {
          // Si el plugin no está instalado, no hacer nada
        }
      })
    }

    document.addEventListener("ionBackButton", handler as EventListener)
    return () => document.removeEventListener("ionBackButton", handler as EventListener)
  }, [history, location.pathname])

  return null
}

export default AndroidBackHandler
