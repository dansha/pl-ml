'use client'

import {
  Clock,
  Calendar,
  Send,
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  Plus,
  Minus,
} from 'lucide-react'
import { useState } from 'react'
export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    tourInterest: '',
    targetDate: '',
    adults: 2,
    children: 0,
    interests: ['Historical & Archaeological'],
    vision: '',
  })
  const [errors, setErrors] = useState({})

  const interestOptions = [
    'Historical & Archaeological',
    'Culinary & Wine Tasting',
    'Bar/Bat Mitzvah & Family',
    'Desert Treks & Nature',
    'Mobility / Accessible Pace',
  ]

  const tourExperiences = [
    'Private Bespoke Israel Tour (Multi-Day)',
    'Jerusalem Old City & Bethlehem Private Day Tour',
    'Masada Sunrise & Dead Sea Float Expedition',
    'Galilee, Nazareth & Golan Heights Heritage',
    'Bar/Bat Mitzvah Multi-Generational Journey',
    'Tel Aviv Culinary & Jaffa Cultural Walk',
    'Self-Guided StoryWalk Audio Adventure',
  ]

  const validateForm = () => {
    const newErrors = {}
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Please enter your full name'
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email address'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }
    if (!formData.tourInterest) {
      newErrors.tourInterest = 'Please select an experience of interest'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleFormSubmit = (e) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 550)
  }

  const handleResetForm = () => {
    setIsSubmitted(false)
    setErrors({})
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      tourInterest: '',
      targetDate: '',
      adults: 2,
      children: 0,
      interests: [],
      vision: '',
    })
  }

  const updateTravelerCount = (type, delta) => {
    setFormData((prev) => {
      const minVal = type === 'adults' ? 1 : 0
      const maxVal = 30
      const nextVal = Math.min(maxVal, Math.max(minVal, prev[type] + delta))
      return { ...prev, [type]: nextVal }
    })
  }

  return (
    <div
      id="inquiry-form"
      className="lg:col-span-7 rounded-3xl bg-surface-container-lowest p-6 sm:p-8 lg:p-space-xl border border-surface-variant shadow-[0_12px_36px_rgba(27,27,28,0.05)]"
    >
      {/* Form Card Header */}
      <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
        <div>
          <div className="text-label-caps uppercase text-secondary mb-1">FAST INQUIRY</div>
          <h2 className="text-headline-lg text-on-surface">Let&apos;s Customize Your Itinerary</h2>
        </div>

        {/* 24h Response Badge */}
        <div className="inline-flex items-center gap-1.5 rounded-full bg-sand-cream px-3 py-1.5 border border-sun-gold/30">
          <Clock className="h-3.5 w-3.5 text-primary" />
          <span className="text-label-md font-semibold text-on-primary-fixed-variant">
            24h Response
          </span>
        </div>
      </div>

      {isSubmitted ? (
        /* Interactive Submission Confirmation State */
        <div className="rounded-2xl bg-surface border border-outline-variant/70 p-6 sm:p-8 text-center space-y-5">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#dcfce7] text-[#15803d]">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <div className="space-y-2">
            <span className="inline-block rounded-full bg-sand-cream px-3 py-1 text-label-caps uppercase text-on-primary-fixed-variant">
              INQUIRY RECEIVED
            </span>
            <h3 className="text-headline-md text-on-surface">Todah Rabah, {formData.fullName}!</h3>
            <p className="text-body-sm text-on-surface-variant max-w-md mx-auto">
              Michael has received your itinerary request and will send a personalized proposal to{' '}
              <strong className="text-on-surface">{formData.email}</strong> within 24 hours.
            </p>
          </div>

          {/* Summary of Selected Options */}
          <div className="rounded-xl bg-surface-container-lowest border border-surface-variant p-space-md text-left space-y-2.5 text-body-sm">
            <div className="flex justify-between py-1 border-b border-surface-container">
              <span className="text-on-surface-variant">Experience:</span>
              <span className="font-semibold text-on-surface text-right">
                {formData.tourInterest}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-surface-container">
              <span className="text-on-surface-variant">Target Dates:</span>
              <span className="font-semibold text-on-surface">
                {formData.targetDate || 'Flexible / To be discussed'}
              </span>
            </div>
            <div className="flex justify-between py-1 border-b border-surface-container">
              <span className="text-on-surface-variant">Travelers:</span>
              <span className="font-semibold text-on-surface">
                {formData.adults} {formData.adults === 1 ? 'Adult' : 'Adults'}
                {formData.children > 0
                  ? `, ${formData.children} ${formData.children === 1 ? 'Child' : 'Children'}`
                  : ''}
              </span>
            </div>
            {formData.interests.length > 0 && (
              <div className="pt-1">
                <span className="text-on-surface-variant block mb-1.5">Focus &amp; Interests:</span>
                <div className="flex flex-wrap gap-1.5">
                  {formData.interests.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-sand-cream px-2 py-0.5 text-label-md font-medium text-on-primary-fixed-variant"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={handleResetForm}
              className="text-label-lg inline-flex items-center justify-center rounded-xl bg-primary-container hover:bg-primary-fixed-dim px-6 py-3 font-semibold text-on-primary-fixed transition-colors cursor-pointer"
            >
              Send Another Inquiry
            </button>
          </div>
        </div>
      ) : (
        /* Interactive Itinerary Customization Form */
        <form onSubmit={handleFormSubmit} noValidate className="space-y-5">
          {/* Row 1: Full Name & Email Address */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="fullName"
                className="block text-label-md font-semibold text-on-surface mb-1.5"
              >
                Full Name <span className="text-error">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                value={formData.fullName}
                onChange={(e) => {
                  setFormData({ ...formData, fullName: e.target.value })
                  if (errors.fullName) setErrors({ ...errors, fullName: undefined })
                }}
                placeholder="e.g. David & Sarah Miller"
                className={`w-full rounded-xl bg-surface-container-low px-3.5 py-2.5 text-body-sm text-on-surface placeholder:text-outline/70 border transition-colors focus:outline-none focus:bg-surface-container-lowest ${
                  errors.fullName
                    ? 'border-error focus:border-error'
                    : 'border-transparent focus:border-primary'
                }`}
              />
              {errors.fullName && <p className="mt-1 text-body-sm text-error">{errors.fullName}</p>}
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-label-md font-semibold text-on-surface mb-1.5"
              >
                Email Address <span className="text-error">*</span>
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => {
                  setFormData({ ...formData, email: e.target.value })
                  if (errors.email) setErrors({ ...errors, email: undefined })
                }}
                placeholder="sarah@example.com"
                className={`w-full rounded-xl bg-surface-container-low px-3.5 py-2.5 text-body-sm text-on-surface placeholder:text-outline/70 border transition-colors focus:outline-none focus:bg-surface-container-lowest ${
                  errors.email
                    ? 'border-error focus:border-error'
                    : 'border-transparent focus:border-primary'
                }`}
              />
              {errors.email && <p className="mt-1 text-body-sm text-error">{errors.email}</p>}
            </div>
          </div>

          {/* Row 2: Phone / WhatsApp & Tour of Interest */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="phone" className="text-label-md font-semibold text-on-surface">
                  Phone / WhatsApp
                </label>
                <span className="text-body-sm text-outline">Optional</span>
              </div>
              <input
                id="phone"
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="+1 (555) 019-2834"
                className="w-full rounded-xl bg-surface-container-low px-3.5 py-2.5 text-body-sm text-on-surface placeholder:text-outline/70 border border-transparent focus:border-primary focus:bg-surface-container-lowest focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="tourInterest"
                className="block text-label-md font-semibold text-on-surface mb-1.5"
              >
                Tour of Interest <span className="text-error">*</span>
              </label>
              <div className="relative">
                <select
                  id="tourInterest"
                  value={formData.tourInterest}
                  onChange={(e) => {
                    setFormData({ ...formData, tourInterest: e.target.value })
                    if (errors.tourInterest) setErrors({ ...errors, tourInterest: undefined })
                  }}
                  className={`w-full appearance-none rounded-xl bg-surface-container-low pl-3.5 pr-9 py-2.5 text-body-sm border transition-colors focus:outline-none focus:bg-surface-container-lowest cursor-pointer ${
                    formData.tourInterest ? 'text-on-surface' : 'text-on-surface-variant'
                  } ${
                    errors.tourInterest
                      ? 'border-error focus:border-error'
                      : 'border-transparent focus:border-primary'
                  }`}
                >
                  <option value="">Select an experience...</option>
                  {tourExperiences.map((exp) => (
                    <option key={exp} value={exp}>
                      {exp}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant" />
              </div>
              {errors.tourInterest && (
                <p className="mt-1 text-body-sm text-error">{errors.tourInterest}</p>
              )}
            </div>
          </div>

          {/* Row 3: Target Date / Month & Travelers Count Steppers */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="targetDate" className="text-label-md font-semibold text-on-surface">
                  Target Date / Month
                </label>
                <span className="text-body-sm text-outline">Approximate</span>
              </div>
              <div className="relative">
                <input
                  id="targetDate"
                  type="text"
                  value={formData.targetDate}
                  onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                  placeholder="e.g. Oct 2026 or Oct 12–18"
                  className="w-full rounded-xl bg-surface-container-low pl-3.5 pr-10 py-2.5 text-body-sm text-on-surface placeholder:text-outline/70 border border-transparent focus:border-primary focus:bg-surface-container-lowest focus:outline-none transition-colors"
                />
                <Calendar className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-on-surface-variant" />
              </div>
            </div>

            <div>
              <span className="block text-label-md font-semibold text-on-surface mb-1.5">
                Travelers Count
              </span>
              <div className="grid grid-cols-2 gap-2">
                {/* Adults Stepper */}
                <div className="flex items-center justify-between rounded-xl bg-surface-container-low px-2.5 py-2">
                  <span className="text-body-sm text-on-surface-variant">Adults</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => updateTravelerCount('adults', -1)}
                      aria-label="Decrease adults"
                      className="flex h-6 w-6 items-center justify-center rounded-md bg-surface-container-lowest text-on-surface hover:bg-sand-cream border border-surface-variant transition-colors cursor-pointer"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="text-label-md font-bold text-on-surface w-4 text-center">
                      {formData.adults}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateTravelerCount('adults', 1)}
                      aria-label="Increase adults"
                      className="flex h-6 w-6 items-center justify-center rounded-md bg-surface-container-lowest text-on-surface hover:bg-sand-cream border border-surface-variant transition-colors cursor-pointer"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                {/* Children Stepper */}
                <div className="flex items-center justify-between rounded-xl bg-surface-container-low px-2.5 py-2">
                  <span className="text-body-sm text-on-surface-variant">Children</span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => updateTravelerCount('children', -1)}
                      aria-label="Decrease children"
                      className="flex h-6 w-6 items-center justify-center rounded-md bg-surface-container-lowest text-on-surface hover:bg-sand-cream border border-surface-variant transition-colors cursor-pointer"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="text-label-md font-bold text-on-surface w-4 text-center">
                      {formData.children}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateTravelerCount('children', 1)}
                      aria-label="Increase children"
                      className="flex h-6 w-6 items-center justify-center rounded-md bg-surface-container-lowest text-on-surface hover:bg-sand-cream border border-surface-variant transition-colors cursor-pointer"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 4: Special Focus & Interests Multi-Select Toggle Chips */}
          <div>
            <span className="block text-label-md font-semibold text-on-surface mb-2">
              Special Focus &amp; Interests
            </span>
            <div className="flex flex-wrap gap-2">
              {interestOptions.map((chip) => {
                const selected = formData.interests.includes(chip)
                return (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => toggleInterest(chip)}
                    aria-pressed={selected}
                    className={`text-label-md rounded-lg px-3 py-1.5 transition-all cursor-pointer border ${
                      selected
                        ? 'bg-sand-cream text-on-primary-fixed border-sun-gold font-semibold shadow-2xs'
                        : 'bg-surface-container-low text-on-surface-variant border-transparent hover:bg-surface-container-high'
                    }`}
                  >
                    {chip}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Row 5: Tell Us About Your Vision Textarea */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="vision" className="text-label-md font-semibold text-on-surface">
                Tell Us About Your Vision
              </label>
              <span className="text-body-sm text-outline">Special requests or questions</span>
            </div>
            <textarea
              id="vision"
              rows={4}
              value={formData.vision}
              onChange={(e) => setFormData({ ...formData, vision: e.target.value })}
              placeholder="Share any special milestones, places you dream of visiting, dietary needs, or accessibility requests..."
              className="w-full rounded-xl bg-surface-container-low p-3.5 text-body-sm text-on-surface placeholder:text-outline/70 border border-transparent focus:border-primary focus:bg-surface-container-lowest focus:outline-none transition-colors resize-y"
            />
          </div>

          {/* Row 6: Submit Button + Consultation Guarantee Note */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="text-label-lg inline-flex items-center justify-center gap-2.5 rounded-xl bg-primary-container hover:bg-primary-fixed-dim active:scale-[0.99] disabled:opacity-70 px-7 py-3.5 font-semibold text-on-primary-fixed shadow-sm transition-all cursor-pointer shrink-0"
            >
              <span>{isSubmitting ? 'Sending Inquiry...' : 'Send Tour Inquiry'}</span>
              <Send className="h-4 w-4 stroke-[2.2]" />
            </button>

            <div className="flex items-start gap-2 text-body-sm text-on-surface-variant">
              <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <span>No payment required now. 100% free itinerary consultation.</span>
            </div>
          </div>
        </form>
      )}
    </div>
  )
}
