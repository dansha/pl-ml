'use client'

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { Sparkles } from 'lucide-react'

const ToastContext = createContext<((message: string) => void) | null>(null)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toastMessage, setToastMessage] = useState<string | null>(null)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [])

  const showToast = (message: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    setToastMessage(message)
    timeoutRef.current = setTimeout(() => setToastMessage(null), 3500)
  }

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-outline-variant/30 bg-deep-charcoal px-4 py-3 text-body-sm text-inverse-on-surface shadow-xl">
          <Sparkles className="h-4 w-4 shrink-0 text-sun-gold" />
          <span>{toastMessage}</span>
        </div>
      )}
    </ToastContext.Provider>
  )
}

export function useToast() {
  const showToast = useContext(ToastContext)
  if (!showToast) {
    throw new Error('useToast must be used within ToastProvider')
  }
  return showToast
}

export function ToastAction({
  children,
  className,
  href,
  message,
}: {
  children: ReactNode
  className: string
  href: string
  message: string
}) {
  const showToast = useToast()

  return (
    <a
      href={href}
      onClick={(event) => {
        event.preventDefault()
        showToast(message)
      }}
      className={className}
    >
      {children}
    </a>
  )
}
