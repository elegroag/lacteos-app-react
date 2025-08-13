import React from "react"
import { IonIcon, IonLabel, IonSpinner } from "@ionic/react"
import { checkmarkCircle, wifiOutline, cloudOfflineOutline } from "ionicons/icons"
import { useNetworkStatus } from "../hooks/use-network-status"

const ConnectionStatusIcon: React.FC = () => {
  const { status } = useNetworkStatus()

  if (status === "connecting") {
    return (
      <>
        <IonIcon icon={wifiOutline} className="connecting-icon" color="warning" />
        <IonLabel>Conectando</IonLabel>
        <IonSpinner name="dots" className="connecting-spinner" color="warning" />
      </>
    )
  }

  if (status === "offline") {
    return (
      <>
        <IonIcon icon={cloudOfflineOutline} color="danger" />
        <IonLabel>Sin conexión</IonLabel>
      </>
    )
  }

  // online
  return (
    <>
      <IonIcon icon={checkmarkCircle} color="success" />
      <IonLabel>En línea</IonLabel>
    </>
  )
}

export default ConnectionStatusIcon
