import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Patakong | El Sabor del Patacón - Cartagena",
  description:
    "Restaurante de comida rápida especializado en patacón y plátano verde en Cartagena, Colombia. Ordena en línea o visítanos.",
  keywords: ["patacón", "Cartagena", "comida rápida", "plátano verde", "restaurante", "Patakong"],
  icons: {
    icon: "/icon.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
