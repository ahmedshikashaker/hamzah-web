import createMiddleware from "next-intl/middleware";
import { locales, defaultLocale } from "./lib/i18n/config";

export default createMiddleware({
  locales,
  defaultLocale,
  localePrefix: "always",
});

export const config = {
  matcher: [
    // keycloak-audit-dashboard: a standalone page without a locale (see next.config.ts)
    "/((?!api|_next|_vercel|keycloak-audit-dashboard|.*\\..*).*)",
  ],
};
