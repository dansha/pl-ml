'use client'

import { Menu, Phone, Search, X } from 'lucide-react'
import { useState } from 'react'
import { useToast } from '../ToastProvider'

const mobileNavigation = [
  'Destinations',
  'Guided Tours',
  'Self Tours',
  'About Us',
  'Reviews',
  'Blog',
  'Contact Us',
]

export default function HeaderInteractive() {
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const showToast = useToast()

  return (
    <>
      <div className="flex items-center gap-2.5 sm:gap-3.5">
        <a
          href="tel:+972545283004"
          className="hidden items-center gap-2 rounded-lg px-2 py-1 text-left transition-colors hover:bg-surface-container-low group xl:flex"
        >
          <Phone className="h-3.5 w-3.5 shrink-0 text-on-surface-variant group-hover:text-primary" />
          <div className="text-label-md font-semibold leading-tight text-on-surface">
            <div>+(972) 54-</div>
            <div>5283004</div>
          </div>
        </a>

        <button
          type="button"
          onClick={() => setSearchOpen((prev) => !prev)}
          aria-label="Search tours and destinations"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-on-surface transition-colors hover:bg-surface-container"
        >
          <Search className="h-4 w-4 stroke-[2.2]" />
        </button>

        <a
          href="#inquiry-form"
          className="text-label-md inline-flex items-center justify-center rounded-xl bg-primary-container px-4 py-2.5 font-semibold text-on-primary-fixed shadow-2xs transition-all hover:bg-primary-fixed-dim active:scale-[0.99] sm:px-5"
        >
          Book a Trip
        </a>

        <button
          type="button"
          onClick={() => showToast('Traveler Portal — Sign in to view saved itineraries')}
          aria-label="User Profile"
          className="relative h-9 w-9 shrink-0 cursor-pointer overflow-hidden rounded-full border border-outline-variant bg-surface-container-low transition-all hover:ring-2 hover:ring-sun-gold/60"
        >
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80"
            alt="Traveler profile"
            className="h-full w-full object-cover"
          />
        </button>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          aria-expanded={mobileMenuOpen}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-on-surface hover:bg-surface-container lg:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {searchOpen && (
        <div className="border-t border-surface-variant pb-3 pt-1">
          <div className="relative ml-auto max-w-md">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-outline" />
            <input
              type="text"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search Jerusalem, Galilee, Masada, StoryWalk..."
              className="w-full rounded-xl border border-outline-variant/60 bg-surface-container-low py-2 pl-10 pr-20 text-body-sm text-on-surface placeholder:text-outline focus:border-primary focus:outline-none"
            />
            <button
              type="button"
              onClick={() => {
                if (searchQuery.trim()) {
                  showToast(`Searching experiences for "${searchQuery}"...`)
                }
                setSearchOpen(false)
              }}
              className="text-label-md absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-lg bg-primary-container px-2.5 py-1 font-semibold text-on-primary-fixed"
            >
              Find
            </button>
          </div>
        </div>
      )}

      {mobileMenuOpen && (
        <div className="space-y-2 border-t border-surface-variant bg-surface px-4 py-4 shadow-lg lg:hidden">
          {mobileNavigation.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={(event) => {
                event.preventDefault()
                setMobileMenuOpen(false)
                if (item !== 'Contact Us') showToast(`Viewing ${item}`)
              }}
              className={`text-label-lg block rounded-lg px-3 py-2.5 ${
                item === 'Contact Us'
                  ? 'bg-sand-cream font-semibold text-on-primary-fixed'
                  : 'text-on-surface-variant hover:bg-surface-container-low'
              }`}
            >
              {item}
            </a>
          ))}
          <div className="flex items-center justify-between border-t border-surface-variant px-3 py-1 pt-3">
            <a
              href="tel:+972545283004"
              className="text-label-md inline-flex items-center gap-2 font-semibold text-on-surface"
            >
              <Phone className="h-3.5 w-3.5 text-primary" />
              +(972) 54-5283004
            </a>
            <span className="text-body-sm text-on-surface-variant">Sun–Thu 8AM–7PM IST</span>
          </div>
        </div>
      )}
    </>
  )
}
