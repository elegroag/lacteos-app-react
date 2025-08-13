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
  IonCheckbox,
  IonText,
  IonCard,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
  IonAlert,
} from "@ionic/react"
import { camera, call, mail, lockClosed, eye, eyeOff, informationCircle, personAdd } from "ionicons/icons"
import { useHistory } from "react-router-dom"
import "./RegistrationStep2.css"

const RegistrationStep2: React.FC = () => {
  const history = useHistory()
  const [formData, setFormData] = useState({
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [showAlert, setShowAlert] = useState(false)

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleRegister = () => {
    if (!acceptTerms) {
      setShowAlert(true)
      return
    }
    // Process registration
    history.push("/dashboard")
  }

  const handleLogin = () => {
    history.push("/login")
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

      <IonContent fullscreen className="registration-content">
        <div className="registration-container">
          <IonCard className="form-card">
            <IonCardContent>
              <IonGrid>
                <IonRow>
                  <IonCol size="12">
                    <div className="photo-upload-container">
                      <div className="photo-upload-area">
                        <IonIcon icon={camera} size="large" color="medium" />
                        <IonText color="medium">
                          <p>Toca para añadir una foto</p>
                        </IonText>
                      </div>
                    </div>
                  </IonCol>
                </IonRow>

                <IonRow>
                  <IonCol size="12">
                    <IonLabel className="field-label">Teléfono de Contacto *</IonLabel>
                    <IonItem className="form-item" lines="none">
                      <IonIcon icon={call} slot="start" color="medium" />
                      <IonInput
                        placeholder="+57 300 123 4567"
                        value={formData.phone}
                        onIonInput={(e) => handleInputChange("phone", e.detail.value!)}
                        inputmode="tel"
                        autocomplete="tel"
                        enterkeyhint="next"
                        clearInput
                      />
                    </IonItem>
                  </IonCol>
                </IonRow>

                <IonRow>
                  <IonCol size="12">
                    <IonLabel className="field-label">Correo Electrónico *</IonLabel>
                    <IonItem className="form-item" lines="none">
                      <IonIcon icon={mail} slot="start" color="medium" />
                      <IonInput
                        placeholder="tu@email.com"
                        type="email"
                        value={formData.email}
                        onIonInput={(e) => handleInputChange("email", e.detail.value!)}
                        autocomplete="email"
                        inputmode="email"
                        autocapitalize="off"
                        spellcheck={false}
                        enterkeyhint="next"
                        clearInput
                      />
                    </IonItem>
                  </IonCol>
                </IonRow>

                <IonRow>
                  <IonCol size="12">
                    <IonLabel className="field-label">Contraseña *</IonLabel>
                    <IonItem className="form-item" lines="none">
                      <IonIcon icon={lockClosed} slot="start" color="medium" />
                      <IonInput
                        placeholder="Mínimo 8 caracteres"
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onIonInput={(e) => handleInputChange("password", e.detail.value!)}
                        autocomplete="new-password"
                        enterkeyhint="next"
                        clearInput
                      />
                      <IonIcon
                        icon={showPassword ? eyeOff : eye}
                        slot="end"
                        color="medium"
                        onClick={() => setShowPassword(!showPassword)}
                      />
                    </IonItem>
                  </IonCol>
                </IonRow>

                <IonRow>
                  <IonCol size="12">
                    <IonLabel className="field-label">Confirmar Contraseña *</IonLabel>
                    <IonItem className="form-item" lines="none">
                      <IonIcon icon={lockClosed} slot="start" color="medium" />
                      <IonInput
                        placeholder="Repite tu contraseña"
                        type={showConfirmPassword ? "text" : "password"}
                        value={formData.confirmPassword}
                        onIonInput={(e) => handleInputChange("confirmPassword", e.detail.value!)}
                        autocomplete="new-password"
                        enterkeyhint="done"
                        clearInput
                      />
                      <IonIcon
                        icon={showConfirmPassword ? eyeOff : eye}
                        slot="end"
                        color="medium"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      />
                    </IonItem>
                  </IonCol>
                </IonRow>

                <IonRow>
                  <IonCol size="12">
                    <div className="terms-container">
                      <IonCheckbox checked={acceptTerms} onIonChange={(e) => setAcceptTerms(e.detail.checked)} />
                      <IonText className="terms-text">
                        <span>Acepto los </span>
                        <span className="terms-link">términos y condiciones</span>
                        <span> y la </span>
                        <span className="terms-link">política de privacidad</span>
                      </IonText>
                    </div>
                  </IonCol>
                </IonRow>
              </IonGrid>
            </IonCardContent>
          </IonCard>

          <IonButton expand="block" color="medium" className="register-button" onClick={handleRegister}>
            <IonIcon icon={personAdd} slot="start" />
            Registrarse
          </IonButton>

          <div className="login-link-container">
            <IonText color="medium">
              <span>¿Ya tienes una cuenta? </span>
              <span className="login-link" onClick={handleLogin}>
                Inicia sesión
              </span>
            </IonText>
          </div>

          <div className="info-section">
            <div className="info-header">
              <IonIcon icon={informationCircle} color="success" />
              <IonText color="success">
                <strong>Información Importante</strong>
              </IonText>
            </div>
            <IonText color="medium" className="info-text">
              <p>Tu registro será verificado por nuestro equipo en un plazo máximo de 24 horas.</p>
            </IonText>
          </div>
        </div>

        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header="Términos y Condiciones"
          message="Debes aceptar los términos y condiciones para continuar."
          buttons={["OK"]}
        />
      </IonContent>
    </IonPage>
  )
}

export default RegistrationStep2
