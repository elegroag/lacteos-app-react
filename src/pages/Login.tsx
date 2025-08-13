"use client"

import type React from "react"
import { useState } from "react"
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonIcon,
  IonText,
  IonCard,
  IonCardContent,
} from "@ionic/react"
import { mail, lockClosed, logIn } from "ionicons/icons"
import { useHistory } from "react-router-dom"
import "./Login.css"

const Login: React.FC = () => {
  const history = useHistory()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = () => {
    // Process login
    history.push("/dashboard")
  }

  const handleRegister = () => {
    history.push("/register/step1")
  }

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="light">
          <IonTitle className="ion-text-center">
            <div className="header-logo">
              <div className="leaf-icons">🌿 🌿</div>
            </div>
          </IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="login-content">
        <div className="login-container">
          <IonText className="login-title">
            <h2>Iniciar Sesión</h2>
          </IonText>

          <IonCard className="form-card">
            <IonCardContent>
              <IonItem className="form-item" lines="none">
                <IonIcon icon={mail} slot="start" color="medium" />
                <IonInput
                  placeholder="tu@email.com"
                  type="email"
                  value={email}
                  onIonInput={(e) => setEmail(e.detail.value!)}
                  autocomplete="email"
                  inputmode="email"
                  autocapitalize="off"
                  spellcheck={false}
                  clearInput
                />
              </IonItem>
              <IonLabel className="field-label">Correo Electrónico</IonLabel>

              <IonItem className="form-item" lines="none">
                <IonIcon icon={lockClosed} slot="start" color="medium" />
                <IonInput
                  placeholder="Contraseña"
                  type="password"
                  value={password}
                  onIonInput={(e) => setPassword(e.detail.value!)}
                  autocomplete="current-password"
                  enterkeyhint="go"
                  clearInput
                  autocorrect="off"
                  autocapitalize="off"
                />
              </IonItem>
              <IonLabel className="field-label">Contraseña</IonLabel>
            </IonCardContent>
          </IonCard>

          <IonButton expand="block" color="success" className="login-button" onClick={handleLogin}>
            <IonIcon icon={logIn} slot="start" />
            Iniciar Sesión
          </IonButton>

          <div className="register-link-container">
            <IonText color="medium">
              <span>¿No tienes cuenta? </span>
              <span className="register-link" onClick={handleRegister}>
                Regístrate aquí
              </span>
            </IonText>
          </div>
        </div>
      </IonContent>
    </IonPage>
  )
}

export default Login
