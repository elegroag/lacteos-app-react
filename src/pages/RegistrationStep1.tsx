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
  IonProgressBar,
  IonText,
  IonCard,
  IonCardContent,
  IonGrid,
  IonRow,
  IonCol,
} from "@ionic/react"
import { person, card, business, location, camera, call, mail } from "ionicons/icons"
import { useHistory } from "react-router-dom"
import "./RegistrationStep1.css"

const RegistrationStep1: React.FC = () => {
  const history = useHistory()
  const [formData, setFormData] = useState({
    fullName: "",
    idNumber: "",
    farmName: "",
    address: "",
    phone: "",
    email: "",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleNext = () => {
    // Validate form data here
    history.push("/register/step2")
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
          <IonText className="registration-title">
            <h2>Registro de Usuario</h2>
          </IonText>

          <div className="progress-container">
            <IonProgressBar value={0.33} color="success"></IonProgressBar>
            <IonText color="medium" className="step-text">
              <p>Paso 1 de 3</p>
            </IonText>
          </div>

          <IonCard className="form-card">
            <IonCardContent>
              <IonGrid>
                <IonRow>
                  <IonCol size="12">
                    <IonItem className="form-item" lines="none">
                      <IonIcon icon={person} slot="start" color="medium" />
                      <IonInput
                        placeholder="Ingresa tu nombre completo"
                        value={formData.fullName}
                        onIonInput={(e) => handleInputChange("fullName", e.detail.value!)}
                        autocapitalize="words"
                        clearInput
                      />
                    </IonItem>
                    <IonLabel className="field-label">Nombre Completo *</IonLabel>
                  </IonCol>
                </IonRow>

                <IonRow>
                  <IonCol size="12">
                    <IonItem className="form-item" lines="none">
                      <IonIcon icon={card} slot="start" color="medium" />
                      <IonInput
                        placeholder="Número de cédula o documento"
                        value={formData.idNumber}
                        onIonInput={(e) => handleInputChange("idNumber", e.detail.value!)}
                        inputmode="numeric"
                        enterkeyhint="next"
                        clearInput
                      />
                    </IonItem>
                    <IonLabel className="field-label">Número de Identificación *</IonLabel>
                  </IonCol>
                </IonRow>

                <IonRow>
                  <IonCol size="12">
                    <IonItem className="form-item" lines="none">
                      <IonIcon icon={business} slot="start" color="medium" />
                      <IonInput
                        placeholder="Ej: Finca Los Alpes"
                        value={formData.farmName}
                        onIonInput={(e) => handleInputChange("farmName", e.detail.value!)}
                        autocapitalize="words"
                        enterkeyhint="next"
                        clearInput
                      />
                    </IonItem>
                    <IonLabel className="field-label">Nombre de la Finca/Establecimiento *</IonLabel>
                  </IonCol>
                </IonRow>

                <IonRow>
                  <IonCol size="12">
                    <IonItem className="form-item" lines="none">
                      <IonIcon icon={location} slot="start" color="medium" />
                      <IonInput
                        placeholder="Dirección de la finca"
                        value={formData.address}
                        onIonInput={(e) => handleInputChange("address", e.detail.value!)}
                        autocapitalize="words"
                        clearInput
                      />
                      <IonIcon icon={location} slot="end" color="success" />
                    </IonItem>
                    <IonLabel className="field-label">Ubicación/Dirección *</IonLabel>
                  </IonCol>
                </IonRow>

                <IonRow>
                  <IonCol size="12">
                    <div className="photo-upload-container">
                      <IonLabel className="field-label">Foto del Establecimiento</IonLabel>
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
                    <IonLabel className="field-label">Teléfono de Contacto *</IonLabel>
                  </IonCol>
                </IonRow>

                <IonRow>
                  <IonCol size="12">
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
                        enterkeyhint="done"
                        clearInput
                      />
                    </IonItem>
                    <IonLabel className="field-label">Correo Electrónico *</IonLabel>
                  </IonCol>
                </IonRow>
              </IonGrid>
            </IonCardContent>
          </IonCard>

          <IonButton expand="block" color="success" className="continue-button" onClick={handleNext}>
            Continuar
          </IonButton>
        </div>
      </IonContent>
    </IonPage>
  )
}

export default RegistrationStep1
