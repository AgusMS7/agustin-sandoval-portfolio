import { defineConfig, devices } from "@playwright/test";

// Con PLAYWRIGHT_BASE_URL seteada se testea contra un server ya levantado
// (en local: el build de la copia temp en el puerto 3100, para no pisar el
// .next del dev server en :3000). Sin la variable, Playwright levanta el
// build de producción en el 3100 (camino de CI).
const externalBaseURL = process.env.PLAYWRIGHT_BASE_URL;

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 90_000,
  expect: { timeout: 15_000 },
  fullyParallel: false,
  workers: 1,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: externalBaseURL ?? "http://localhost:3100",
    trace: "retain-on-failure",
    // La suite existente asume el sitio en español: con locale es-AR la raíz
    // redirige a /es (default del sitio) y los textos esperados coinciden.
    locale: "es-AR",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
    },
    {
      name: "mobile",
      use: { ...devices["Pixel 5"] },
    },
    {
      // Aproximación a Safari iOS (engine WebKit + descriptor iPhone):
      // no reemplaza el dispositivo real, pero detecta roturas del layout
      // en ese engine antes del Hito 6.
      name: "webkit-iphone",
      use: { ...devices["iPhone 13"] },
    },
  ],
  webServer: externalBaseURL
    ? undefined
    : {
        command: "npm run build && npm run start -- -p 3100",
        url: "http://localhost:3100",
        reuseExistingServer: false,
        timeout: 300_000,
      },
});
