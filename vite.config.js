import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";
export default defineConfig({
    plugins: [
        react(),
        VitePWA({
            registerType: "autoUpdate",
            injectRegister: "auto",
            includeAssets: ["icons/icon.svg"],
            manifest: {
                name: "HikePay",
                short_name: "HikePay",
                description: "Negotiate your salary with clarity.",
                theme_color: "#111827",
                background_color: "#f8fafc",
                display: "standalone",
                orientation: "portrait",
                start_url: "/",
                scope: "/",
                icons: [
                    {
                        src: "/icons/icon.svg",
                        sizes: "any",
                        type: "image/svg+xml",
                        purpose: "any maskable",
                    },
                ],
            },
            workbox: {
                globPatterns: ["**/*.{js,css,html,svg,png,ico,webmanifest}"],
                navigateFallback: "/index.html",
                cleanupOutdatedCaches: true,
                clientsClaim: true,
                skipWaiting: true,
            },
            devOptions: {
                enabled: false,
            },
        }),
    ],
});
