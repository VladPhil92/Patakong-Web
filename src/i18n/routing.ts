import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["es", "en"],
  defaultLocale: "es",
  pathnames: {
    "/": "/",
    "/nosotros": {
      es: "/nosotros",
      en: "/about",
    },
    "/sedes": {
      es: "/sedes",
      en: "/locations",
    },
    "/menu": "/menu",
    "/login": "/login",
    "/registro": {
      es: "/registro",
      en: "/register",
    },
    "/dashboard": "/dashboard",
    "/dashboard/pedidos": {
      es: "/dashboard/pedidos",
      en: "/dashboard/orders",
    },
    "/dashboard/puntos": {
      es: "/dashboard/puntos",
      en: "/dashboard/points",
    },
    "/dashboard/perfil": {
      es: "/dashboard/perfil",
      en: "/dashboard/profile",
    },
  },
});
