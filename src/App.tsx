import React, { useEffect } from "react"
import { Route, Redirect } from "react-router-dom"
import { IonApp, IonRouterOutlet, setupIonicReact } from "@ionic/react"
import { IonReactRouter } from "@ionic/react-router"
import { Capacitor } from "@capacitor/core"

/* Core CSS required for Ionic components to work properly */
import "@ionic/react/css/core.css"

/* Basic CSS for apps built with Ionic */
import "@ionic/react/css/normalize.css"
import "@ionic/react/css/structure.css"
import "@ionic/react/css/typography.css"

/* Optional CSS utils that can be commented out */
import "@ionic/react/css/padding.css"
import "@ionic/react/css/float-elements.css"
import "@ionic/react/css/text-alignment.css"
import "@ionic/react/css/text-transformation.css"
import "@ionic/react/css/flex-utils.css"
import "@ionic/react/css/display.css"

/* Theme variables */
import "./theme/variables.css"

/* Pages */
import RegistrationStep1 from "./pages/RegistrationStep1"
import RegistrationStep2 from "./pages/RegistrationStep2"
import Login from "./pages/Login"
import Dashboard from "./pages/Dashboard"
import AndroidBackHandler from "./components/AndroidBackHandler"

// Forzar modo Material Design (Android) y mantener animaciones y ripple
setupIonicReact({ mode: "md", animated: true, rippleEffect: true })

const App: React.FC = () => {
  // Ajustes de StatusBar en Android (si el plugin está disponible)
  useEffect(() => {
    if (Capacitor.getPlatform() === "android") {
      ;(async () => {
        try {
          const mod: any = await import("@capacitor/status-bar")
          await mod.StatusBar.setOverlaysWebView({ overlay: false })
          // Fondo acorde al primary shade, texto claro para buen contraste
          await mod.StatusBar.setBackgroundColor({ color: "#238a3e" })
          await mod.StatusBar.setStyle({ style: mod.Style.Light })
        } catch {
          // Plugin no instalado: continuar sin bloquear
        }
      })()
    }
  }, [])

  return (
    <IonApp>
      <IonReactRouter>
        <AndroidBackHandler />
        <IonRouterOutlet>
          <Route exact path="/login" component={Login} />
          <Route exact path="/register/step1" component={RegistrationStep1} />
          <Route exact path="/register/step2" component={RegistrationStep2} />
          <Route exact path="/dashboard" component={Dashboard} />
          <Route exact path="/" render={() => <Redirect to="/login" />} />
        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
  )
}

export default App
