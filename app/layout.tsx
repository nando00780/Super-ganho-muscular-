import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Ganhar Massa Muscular - O Segredo Para Transformar Seu Corpo',
  description: 'Descubra os segredos para ganhar massa muscular rapidamente. Treinos intensos, nutrição poderosa e suplementação premium. Transforme seu corpo agora!',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  )
}