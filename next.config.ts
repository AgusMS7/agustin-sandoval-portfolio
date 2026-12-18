import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  // portfolio.test: host local para probar hCaptcha (no acepta localhost).
  // Requiere la entrada en el archivo hosts apuntando a 127.0.0.1.
  allowedDevOrigins: ["192.168.100.2", "portfolio.test"],
  poweredByHeader: false,
  reactStrictMode: true,
};

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

export default withNextIntl(nextConfig);
