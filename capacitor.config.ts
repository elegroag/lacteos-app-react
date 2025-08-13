import type { CapacitorConfig } from "@capacitor/cli"

const config: CapacitorConfig = {
  appId: "com.dairysupplier.app",
  appName: "Dairy Supplier Dashboard",
  webDir: "dist",
  server: {
    androidScheme: "https",
  },
}

export default config
