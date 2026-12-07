import { Plus_Jakarta_Sans, Open_Sans, Rubik } from 'next/font/google'

export const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

export const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-open-sans',
  display: 'swap',
})

export const rubik = Rubik({
  subsets: ['latin', 'hebrew'], // Included 'hebrew' if needed for localizations
  variable: '--font-rubik',
  display: 'swap',
})
