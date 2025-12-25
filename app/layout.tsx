import type { Metadata } from 'next'
import { Space_Grotesk } from 'next/font/google'
import './globals.css'

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = {
  title: 'Gustavo | Cybersecurity Engineer & Full Stack Developer',
  description: 'Portfolio of Amjed Ashraf - Cybersecurity Engineer, Full Stack Developer, CTF Player, and Pentester',
  keywords: ['Cybersecurity', 'Full Stack Developer', 'Pentester', 'CTF', 'Next.js', 'React'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={spaceGrotesk.className}>
        {children}
      </body>
    </html>
  )
}
