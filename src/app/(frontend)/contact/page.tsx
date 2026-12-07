import { Home, Star, Car, RotateCcw, Users, Compass, Award, ExternalLink } from 'lucide-react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ChannelsList from './ChannelsList'
import ContactForm from './ContactForm'
import { ToastAction } from '../ToastProvider'

export default function ContactPage() {
  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface selection:bg-sand-cream selection:text-on-primary-fixed">
      <Header />

      <main id="top" className="flex-1 hero-ambient-glow">
        <div className="mx-auto max-w-290 px-4 sm:px-6 lg:px-8 pt-6 pb-16 sm:pb-24">
          <section className="mb-9 sm:mb-11">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-label-md mb-5">
              <ToastAction
                href="#home"
                message="Returning to Home"
                className="inline-flex items-center gap-1.5 text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <Home className="h-3.5 w-3.5 text-outline" />
                <span>Home</span>
              </ToastAction>
              <span className="text-outline">/</span>
              <span className="font-semibold text-on-surface">Contact Us</span>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full bg-sand-cream px-3.5 py-1.5 mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              <span className="text-label-caps uppercase text-on-primary-fixed-variant">
                WE&apos;D LOVE TO HEAR FROM YOU
              </span>
            </div>

            <h1 className="text-display-hero-mobile md:text-display-hero text-on-surface max-w-4xl mb-4">
              Plan Your Unforgettable Journey in Israel
            </h1>

            <p className="text-body-lg text-on-surface-variant max-w-170">
              Whether you&apos;re seeking a bespoke private tour, joining a curated small-group
              excursion, or have questions regarding our self-guided StoryWalk adventures, Dan and
              our local guiding team are ready to craft your experience.
            </p>
          </section>

          <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter lg:gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              {/* Guide Profile Card */}
              <div className="rounded-2xl bg-surface-container-low p-5 border border-surface-variant flex items-center gap-4">
                <div className="relative shrink-0">
                  <img
                    src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=85"
                    alt="Dan Shamir — Founder & Certified Senior Guide"
                    className="h-16 w-16 rounded-full object-cover border-2 border-white shadow-2xs"
                  />
                  {/* Online availability green dot */}
                  <span
                    title="Online & Available"
                    className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full bg-[#16a34a] ring-2 ring-[#f6f3f2]"
                  />
                </div>

                <div className="min-w-0">
                  <h2 className="text-headline-sm text-on-surface">Dan Shamir</h2>
                  <p className="text-body-sm text-on-surface-variant mt-0.5">
                    Founder &amp; Certified Senior Guide (License #8492)
                  </p>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <div className="flex items-center text-sun-gold" aria-label="5 out of 5 stars">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="h-3.5 w-3.5 fill-sun-gold text-sun-gold" />
                      ))}
                    </div>
                    <span className="text-label-md font-bold text-on-surface">4.98</span>
                    <span className="text-body-sm text-on-surface-variant">(480+ Reviews)</span>
                  </div>
                </div>
              </div>

              {/* Direct Channels Container */}
              <ChannelsList />

              {/* Connect & Follow the Journey + Groups & Delegations Card */}
              <div className="rounded-2xl bg-surface-container-low p-5 border border-surface-variant space-y-4">
                <div>
                  <div className="text-label-caps uppercase text-on-surface-variant mb-3">
                    CONNECT &amp; FOLLOW THE JOURNEY
                  </div>

                  {/* Social Pills Row */}
                  <div className="grid grid-cols-3 gap-2">
                    <ToastAction
                      message="Opening Dans Tours on TripAdvisor (4.98★)"
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-surface-container-lowest hover:bg-sand-cream/60 border border-surface-variant px-2.5 py-2 text-label-md font-semibold text-on-surface shadow-2xs transition-colors cursor-pointer"
                    >
                      <Award className="h-3.5 w-3.5 text-[#16a34a] shrink-0" />
                      <span className="truncate">TripAdvisor</span>
                    </ToastAction>

                    <ToastAction
                      message="Opening @danstours.israel on Instagram"
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-surface-container-lowest hover:bg-sand-cream/60 border border-surface-variant px-2.5 py-2 text-label-md font-semibold text-on-surface shadow-2xs transition-colors cursor-pointer"
                    >
                      <Compass className="h-3.5 w-3.5 text-[#db2777] shrink-0" />
                      <span className="truncate">Instagram</span>
                    </ToastAction>

                    <ToastAction
                      message="Opening Dans Tours Video Guides on YouTube"
                      className="flex items-center justify-center gap-1.5 rounded-xl bg-surface-container-lowest hover:bg-sand-cream/60 border border-surface-variant px-2.5 py-2 text-label-md font-semibold text-on-surface shadow-2xs transition-colors cursor-pointer"
                    >
                      <ExternalLink className="h-3.5 w-3.5 text-[#dc2626] shrink-0" />
                      <span className="truncate">YouTube</span>
                    </ToastAction>
                  </div>
                </div>

                {/* Groups & Delegations Info Callout */}
                <div className="pt-3 border-t border-outline-variant/50 flex items-start gap-2.5">
                  <Users className="h-4 w-4 text-sun-gold shrink-0 mt-0.5" />
                  <p className="text-body-sm text-on-surface-variant">
                    <strong className="font-semibold text-on-surface">
                      Groups &amp; Delegations:
                    </strong>{' '}
                    We regularly accommodate multi-generational family celebrations,
                    synagogue/church groups, and specialized academic expeditions with private buses
                    and certified bilingual educators.
                  </p>
                </div>
              </div>
            </div>
            <ContactForm />
          </section>

          <section
            aria-label="Our Guarantees"
            className="mt-space-xxl grid grid-cols-1 md:grid-cols-3 gap-5"
          >
            {/* Card 1: Ministry of Tourism Certified */}
            <div className="rounded-2xl bg-surface-container-low p-space-lg border border-surface-variant flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sand-cream text-primary">
                <Award className="h-5 w-5 stroke-[2.1]" />
              </div>
              <div>
                <h3 className="text-headline-sm text-on-surface">Ministry of Tourism Certified</h3>
                <p className="text-body-sm text-on-surface-variant mt-1.5">
                  Official state-licensed Israeli tour guides with specialized training in
                  archaeology, theology, and geography.
                </p>
              </div>
            </div>

            {/* Card 2: Private Luxury Transport */}
            <div className="rounded-2xl bg-surface-container-low p-space-lg border border-surface-variant flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary-fixed text-on-secondary-fixed-variant">
                <Car className="h-5 w-5 stroke-[2.1]" />
              </div>
              <div>
                <h3 className="text-headline-sm text-on-surface">Private Luxury Transport</h3>
                <p className="text-body-sm text-on-surface-variant mt-1.5">
                  Air-conditioned Mercedes VIP touring vans with complimentary Wi-Fi, bottled
                  mineral water, and refreshments.
                </p>
              </div>
            </div>

            {/* Card 3: Flexible Cancellation */}
            <div className="rounded-2xl bg-surface-container-low p-space-lg border border-surface-variant flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sand-cream text-primary">
                <RotateCcw className="h-5 w-5 stroke-[2.1]" />
              </div>
              <div>
                <h3 className="text-headline-sm text-on-surface">Flexible Cancellation</h3>
                <p className="text-body-sm text-on-surface-variant mt-1.5">
                  Peace of mind guaranteed with transparent refund terms and smooth date
                  rescheduling if travel plans change.
                </p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}
