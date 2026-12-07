import HeaderInteractive from './HeaderInteractive'
import { ToastAction } from './ToastProvider'
import { getHeaderData } from '@/app/(frontend)/data/header'

export default async function Header() {
  const { title, navLinks } = await getHeaderData()
  //console.log('headerData-title:', { title })
  //console.log('headerData-navLinks:', { navLinks })
  const navigation = navLinks!.map((link) => ({
    label: link.label,
    url: link.url,
    active: link.label === 'Contact Us' ? true : false,
  }))

  return (
    <header className="sticky top-0 z-40 w-full border-b border-surface-variant bg-surface/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex h-18.5 items-center justify-between gap-4">
          <a
            href="#top"
            className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
            aria-label={title}
          >
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-outline-variant/60 bg-sand-cream shadow-2xs transition-transform group-hover:scale-105">
              <svg
                viewBox="0 0 32 32"
                className="h-6 w-6"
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
                <path
                  d="M16 4V6M23.5 6.5L22 8M8.5 6.5L10 8"
                  stroke="var(--primary)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-label-lg font-extrabold tracking-tight text-on-surface">
                {title}
              </span>
              <span className="-mt-1 text-label-lg font-bold tracking-tight text-on-surface">
                Tours
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 lg:flex xl:gap-7" aria-label="Main Navigation">
            {navigation.map((item) =>
              item.active ? (
                <a
                  key={item.label}
                  href={`#${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  className="text-label-md relative py-1 font-semibold text-on-surface transition-colors"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full bg-sun-gold" />
                </a>
              ) : (
                <ToastAction
                  key={item.label}
                  href={`#${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  message={`Navigating to ${item.label} section`}
                  className="text-label-md relative py-1 text-on-surface-variant transition-colors hover:text-on-surface"
                >
                  {item.label}
                </ToastAction>
              ),
            )}
          </nav>

          <HeaderInteractive />
        </div>
      </div>
    </header>
  )
}
