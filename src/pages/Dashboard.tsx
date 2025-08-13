import type React from "react"
import {
  IonContent,
  IonHeader,
  IonPage,
  IonTitle,
  IonToolbar,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonIcon,
  IonGrid,
  IonRow,
  IonCol,
  IonText,
  IonItem,
  IonLabel,
  IonList,
  IonFooter,
  IonTabBar,
  IonTabButton,
} from "@ionic/react"
import { person, business, statsChart, notifications, add, checkmarkCircle, timeOutline, home, cube } from "ionicons/icons"
import "./Dashboard.css"
import ConnectionStatusIcon from "../components/ConnectionStatusIcon"

const Dashboard: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar color="light">
          <IonTitle>Dashboard - Proveedores Lácteos</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="dashboard-content">
        <div className="dashboard-container">
          {/* Welcome Section */}
          <IonCard className="welcome-card">
            <IonCardContent>
              <IonText>
                <h2>¡Bienvenido!</h2>
                <p>Gestiona tu registro como proveedor de productos lácteos</p>
              </IonText>
            </IonCardContent>
          </IonCard>

          {/* Status Cards */}
          <IonGrid>
            <IonRow>
              <IonCol size="6">
                <IonCard className="status-card pending">
                  <IonCardContent>
                    <IonIcon icon={timeOutline} size="large" />
                    <IonText>
                      <h3>Pendiente</h3>
                      <p>Verificación</p>
                    </IonText>
                  </IonCardContent>
                </IonCard>
              </IonCol>
              <IonCol size="6">
                <IonCard className="status-card approved">
                  <IonCardContent>
                    <IonIcon icon={checkmarkCircle} size="large" />
                    <IonText>
                      <h3>0</h3>
                      <p>Productos</p>
                    </IonText>
                  </IonCardContent>
                </IonCard>
              </IonCol>
            </IonRow>
          </IonGrid>

          {/* Quick Actions */}
          <IonCard>
            <IonCardHeader>
              <IonCardTitle>Acciones Rápidas</IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <IonList>
                <IonItem button lines="none" detail={false}>
                  <IonIcon icon={person} slot="start" color="success" />
                  <IonLabel>
                    <h2>Mi Perfil</h2>
                    <p>Ver y editar información personal</p>
                  </IonLabel>
                </IonItem>

                <IonItem button lines="none" detail={false}>
                  <IonIcon icon={business} slot="start" color="success" />
                  <IonLabel>
                    <h2>Mi Establecimiento</h2>
                    <p>Información de la finca o establecimiento</p>
                  </IonLabel>
                </IonItem>

                <IonItem button lines="none" detail={false}>
                  <IonIcon icon={add} slot="start" color="success" />
                  <IonLabel>
                    <h2>Agregar Producto</h2>
                    <p>Registrar nuevo producto lácteo</p>
                  </IonLabel>
                </IonItem>

                <IonItem button lines="none" detail={false}>
                  <IonIcon icon={statsChart} slot="start" color="success" />
                  <IonLabel>
                    <h2>Reportes</h2>
                    <p>Ver estadísticas y reportes</p>
                  </IonLabel>
                </IonItem>
              </IonList>
            </IonCardContent>
          </IonCard>

          {/* Notifications */}
          <IonCard>
            <IonCardHeader>
              <IonCardTitle>
                <IonIcon icon={notifications} /> Notificaciones
              </IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <div className="notification-item">
                <IonText color="warning">
                  <p>
                    <strong>Verificación Pendiente:</strong> Tu registro está siendo revisado por nuestro equipo. Te
                    notificaremos en un plazo máximo de 24 horas.
                  </p>
                </IonText>
              </div>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>

      {/* Footer Tab Navigation con indicador de conexión a la derecha */}
      <IonFooter className="dashboard-footer">
        <IonTabBar slot="bottom" className="tabbar-with-status">
          <IonTabButton tab="home" href="#">
            <IonIcon icon={home} />
            <IonLabel>Inicio</IonLabel>
          </IonTabButton>
          <IonTabButton tab="productos" href="#">
            <IonIcon icon={cube} />
            <IonLabel>Productos</IonLabel>
          </IonTabButton>
          <IonTabButton tab="reportes" href="#">
            <IonIcon icon={statsChart} />
            <IonLabel>Reportes</IonLabel>
          </IonTabButton>
          <IonTabButton className="status-indicator" tab="status" disabled>
            <ConnectionStatusIcon />
          </IonTabButton>
        </IonTabBar>
      </IonFooter>
    </IonPage>
  )
}

export default Dashboard
