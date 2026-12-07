'use client'
import { useState } from 'react'
import { Mail, Star, ShieldCheck, CheckCircle2, Compass, Globe } from 'lucide-react'

export default function Footer() {
  const [toastMessage, setToastMessage] = useState<string | null>(null)

  const [newsletterEmail, setNewsletterEmail] = useState('')
  const [newsletterStatus, setNewsletterStatus] = useState('idle') // idle | success | error

  const showToast = (msg: string): void => {
    setToastMessage(msg)
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev))
    }, 3500)
  }

  const handleNewsletterSubmit = (e) => {
    e.preventDefault()
    if (!newsletterEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newsletterEmail)) {
      setNewsletterStatus('error')
      return
    }
    setNewsletterStatus('success')
    setNewsletterEmail('')
    setTimeout(() => setNewsletterStatus('idle'), 4000)
  }

  return (
    <footer className="bg-surface-container-low border-t border-surface-variant">
      <div className="mx-auto max-w-290 px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        {/* 4-Column Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-9 lg:gap-8 pb-12 border-b border-outline-variant/50">
          {/* Brand Column (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sand-cream border border-outline-variant/60">
                <svg
                  viewBox="0 0 32 32"
                  className="h-5 w-5"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="16" cy="14" r="6" fill="var(--color-sun-gold)" />
                  <path
                    d="M5 24C8.5 19.5 12.5 18 16 18C19.5 18 23.5 19.5 27 24"
                    stroke="var(--primary)"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <span className="text-headline-sm text-on-surface">Dans Tours</span>
            </a>

            <p className="text-body-sm text-on-surface-variant max-w-xs">
              Crafting unforgettable small-group adventures and bespoke cultural journeys across
              Europe, the Mediterranean, and Latin America with certified local guides.
            </p>

            {/* 4 Circular Social / Contact Icons */}
            <div className="flex items-center gap-2.5 pt-1">
              {[
                { icon: Globe, label: 'Global Destinations' },
                { icon: CheckCircle2, label: 'Verified Guide Network' },
                { icon: Compass, label: 'StoryWalk Routes' },
                { icon: Mail, label: 'Contact Concierge' },
              ].map(({ icon: IconComponent, label }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  onClick={() => showToast(label)}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface-variant hover:border-primary hover:text-on-surface transition-colors cursor-pointer"
                >
                  <IconComponent className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
          </div>

          {/* Destinations Column (3 Cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-label-lg font-semibold text-on-surface mb-4">Destinations</h4>
            <ul className="space-y-2.5 text-body-sm text-on-surface-variant">
              {[
                'Italian Riviera & Amalfi',
                'Greek Cyclades Islands',
                'Swiss Alpine Passes',
                'Patagonia Wilderness',
                'Kyoto & Coastal Japan',
              ].map((dest) => (
                <li key={dest}>
                  <a
                    href={`#${dest.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={(e) => {
                      e.preventDefault()
                      showToast(`Exploring ${dest}`)
                    }}
                    className="hover:text-on-surface transition-colors"
                  >
                    {dest}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column (2 Cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-label-lg font-semibold text-on-surface mb-4">Company</h4>
            <ul className="space-y-2.5 text-body-sm text-on-surface-variant">
              {[
                'Our Founders & Story',
                'Traveler Testimonials',
                'Private & Custom Tours',
                'Travel Guides & Journal',
                'Contact Us',
              ].map((link) => (
                <li key={link}>
                  <a
                    href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={(e) => {
                      e.preventDefault()
                      if (link !== 'Contact Us') showToast(`Viewing ${link}`)
                    }}
                    className={`transition-colors ${
                      link === 'Contact Us'
                        ? 'font-semibold text-on-surface'
                        : 'hover:text-on-surface'
                    }`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Dispatch Newsletter Column (3 Cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-label-lg font-semibold text-on-surface mb-3">
              Dispatch Newsletter
            </h4>
            <p className="text-body-sm text-on-surface-variant mb-4">
              Receive seasonal release dates, secret itineraries, and special member departures.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="space-y-2.5">
              <input
                type="email"
                value={newsletterEmail}
                onChange={(e) => {
                  setNewsletterEmail(e.target.value)
                  if (newsletterStatus !== 'idle') setNewsletterStatus('idle')
                }}
                placeholder="Enter your email"
                aria-label="Email address for Dispatch Newsletter"
                className="w-full rounded-xl bg-surface-container-lowest border border-surface-variant px-3.5 py-2.5 text-body-sm text-on-surface placeholder:text-outline focus:outline-none focus:border-primary"
              />
              <button
                type="submit"
                className="text-label-md w-full rounded-xl bg-deep-charcoal hover:bg-inverse-surface py-2.5 font-semibold text-on-primary transition-colors cursor-pointer"
              >
                Subscribe
              </button>
            </form>

            {newsletterStatus === 'success' && (
              <p className="mt-2 text-body-sm font-medium text-[#15803d]">
                Welcome aboard! You&apos;re subscribed to Dispatch.
              </p>
            )}
            {newsletterStatus === 'error' && (
              <p className="mt-2 text-body-sm font-medium text-error">
                Please enter a valid email address.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Legal & Trust Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-body-sm text-on-surface-variant">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-5">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              <span>100% Financial Protection</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-3.5 w-3.5 fill-sun-gold text-sun-gold" />
              <span>4.9/5 Average Review (1.2k+ Travelers)</span>
            </span>
          </div>

          <div className="text-center sm:text-right">
            © 2025 Dans Tours Expeditions Ltd. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}
