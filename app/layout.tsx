import type { Metadata } from 'next'
import StickyApplyButton from '@/components/StickyApplyButton'
import WhatsAppFloatingButton from '@/components/WhatsAppFloatingButton'
import './globals.css'

export const metadata: Metadata = {
  title: 'Kings & Queens School | Premium School in Umuahia',
  description: 'A premium, digitally-enabled school in Umuahia combining Nigerian curriculum excellence with modern digital learning support.',
  keywords: 'school in umuahia, kings and queens school, premium school in abia state, nigerian curriculum school, digital learning school',
  icons: {
    icon: '/images/logo.png',
    shortcut: '/images/logo.png',
    apple: '/images/logo.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
        <StickyApplyButton />
        <WhatsAppFloatingButton />
      </body>
    </html>
  )
}
