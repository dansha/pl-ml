import React from 'react'
import './globals.css'
import { Metadata } from 'next'
import { plusJakartaSans, openSans, rubik } from '@/app/fonts'
import { ToastProvider } from './ToastProvider'

export const metadata: Metadata = {
  description: 'A blank template using Payload in a Next.js app.',
  title: 'Payload Blank Template',
}

export default async function RootLayout(props: { children: React.ReactNode }) {
  const { children } = props

  return (
    <html
      lang="he"
      className={`h-full ${plusJakartaSans.variable} ${openSans.variable} ${rubik.variable}`}
    >
      <body className="h-full ">
        <ToastProvider>
          <main>{children}</main>
        </ToastProvider>
      </body>
    </html>
  )
}
