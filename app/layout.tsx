import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Historial de Esquemas Flyway',
  description: 'Dashboard que muestra el historial de migraciones de la base de datos aplicadas mediante Flyway, con posibilidad de filtrar por cada campo.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
