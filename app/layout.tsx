import { Inter } from 'next/font/google'
import './globals.css'
import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { Toaster } from "react-hot-toast";


const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'CHAT2CHAT',
  description: 'CHAT2CHAT',
}

export default function RootLayout({ children }: { children: ReactNode }) {
 
  return (
    <html lang="en">
      <body className={inter.className}>
      <Toaster position="bottom-center" />
        {children}
      </body>
    </html>
  )
}
