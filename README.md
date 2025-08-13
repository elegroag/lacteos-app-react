# Dairy Supplier Dashboard

Aplicación web y móvil (Android) construida con Ionic React + Vite y Capacitor.

- UI con Ionic React y Tailwind.
- Web (desarrollo/build) con Vite.
- App Android empaquetada con Capacitor.

---

## Stack

- React 19 (`react`, `react-dom`)
- Ionic React (`@ionic/react`, `@ionic/core`, `ionicons`)
- Vite 5 (`vite`, `@vitejs/plugin-react`)
- Capacitor (`@capacitor/cli`, `@capacitor/core`, `@capacitor/android`)
- Tailwind CSS 4
- Gestor de paquetes: pnpm

Rutas y config clave:
- `package.json`: scripts de npm/pnpm
- `capacitor.config.ts`: `appId`, `appName`, `webDir`, `server`
- `vite.config.ts`: configuración de Vite
- `index.html`: punto de entrada Vite

---

## Requisitos previos

- Node.js 18+ y pnpm (proyecto usa `packageManager: pnpm@10.x`).
- Android:
  - Android Studio (SDKs y emulador)
  - Java 17 (JDK) y variables `JAVA_HOME`, `ANDROID_HOME` configuradas
  - Dispositivo con depuración USB o emulador

---

## Scripts disponibles

Desde `package.json`:
- `pnpm dev` → Vite dev server (HMR)
- `pnpm build` → Compilación de Vite (salida en `dist/`)
- `pnpm start` / `pnpm preview` → Previsualizar build
- `pnpm lint` → Lint

Adicionales ya incluidos:
- `prepare:android`: `pnpm build && pnpm cap:sync` (genera `dist/` y sincroniza con Android)
- `cap:add:android`: `cap add android`
- `cap:sync`: `cap sync android`
- `cap:open`: `cap open android`
- `cap:run:android`: `cap run android -l --external`

> Nota: Si no agregas scripts, puedes usar `pnpm exec <comando>` directamente.

---

## Ejecución en navegador (Browser)

- Desarrollo (HMR):
  ```bash
  pnpm dev
  ```
  App en: http://localhost:3000

- Producción (build estático):
  ```bash
  pnpm build && pnpm preview
  ```

---

## Android con Capacitor

Asegúrate de que `capacitor.config.ts` tenga `webDir: "dist"` (ya configurado) y un `appId` único.

### 1) Inicializar plataforma Android (primera vez)
```bash
pnpm exec cap add android
```

### 2) Empaquetar assets web para la app
- Build de producción a `dist/`:
  ```bash
  pnpm build
  ```

### 3) Sincronizar con Capacitor
```bash
pnpm exec cap sync android
```

### 4) Abrir en Android Studio y ejecutar
```bash
pnpm exec cap open android
```
- Elige un emulador o dispositivo físico y presiona Run.

### Live Reload (opcional en desarrollo)
- Lanza el servidor de desarrollo:
  ```bash
  pnpm dev
  ```
- Opción A (recomendada): Ejecuta con live reload y red externa:
  ```bash
  pnpm exec cap run android -l --external
  ```
- Opción B (config explícita): En `capacitor.config.ts` para desarrollo, usa:
  ```ts
  server: {
    url: 'http://<TU_IP_LOCAL>:3000',
    cleartext: true,
  }
  ```
  Reemplaza `<TU_IP_LOCAL>` y vuelve a `pnpm exec cap run android`.

> Notas:
> - Para Live Reload con HTTP, `cleartext: true` es necesario en Android 9+.
> - En producción, elimina `server.url` y vuelve a `webDir`.

### Generar APK/AAB de release
1) Genera assets estáticos:
   ```bash
   pnpm build
   pnpm exec cap sync android
   ```
2) Abre Android Studio (`cap open android`), genera firma (keystore) y crea `AAB` para Play Store o `APK` para testing.

---

## Estructura del proyecto (resumen)

- `src/` → app React + rutas (Ionic + React Router)
- `components/` → componentes reutilizables (Ionic + React)
- `hooks/` → hooks personalizados de React
- `lib/` → utilidades/lógica compartida
- `public/` → assets públicos
- `styles/` → estilos globales (Tailwind, CSS)

> Convención: promover composición de componentes y uso de hooks para estado/lógica.

---

## Solución de problemas

- Pantalla en blanco en Android:
  - Verifica que generaste estáticos en `dist/` y que `webDir` apunta a `dist`.
  - Ejecuta `pnpm exec cap sync android` tras cada cambio de assets.

- Live Reload no conecta:
  - Asegura que el dispositivo/emulador alcance `http://<TU_IP_LOCAL>:3000`.
  - Usa `--external` y autoriza firewall/red.

- Vite no compila:
  - Asegúrate de tener Node 18+ y que `vite` y `@vitejs/plugin-react` están instalados.

---

## Licencia

Privado / Interno (ajusta según corresponda).
