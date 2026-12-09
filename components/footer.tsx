import { ArrowUp, AtSign, Camera, Music2 } from 'lucide-react'
import { INR_PER_USD } from '@/lib/config'
import { NAV_LINKS } from '@/lib/data'
import { WhiskLogo } from './navbar'

const SOCIALS = [
  { label: 'Instagram (placeholder)', icon: Camera },
  { label: 'Pinterest (placeholder)', icon: AtSign },
  { label: 'Spotify playlist (placeholder)', icon: Music2 },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 py-14 md:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="flex max-w-xs flex-col gap-3">
            <a href="#home" className="flex items-center gap-2">
              <WhiskLogo className="size-10" />
              <span className="font-serif text-xl font-semibold">
                The Little Whisk <span className="text-primary">♡</span>
              </span>
            </a>
            <p className="font-hand text-2xl text-primary">Made with love, served with sweetness.</p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="text-foreground/80 transition hover:text-primary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col gap-3">
            <span className="text-sm font-semibold">Follow along</span>
            <ul className="flex gap-2">
              {SOCIALS.map(({ label, icon: Icon }) => (
                <li key={label}>
                  <a
                    href="#contact"
                    title={label}
                    className="flex size-10 items-center justify-center rounded-full bg-blush text-primary transition hover:-translate-y-0.5 hover:bg-primary hover:text-primary-foreground"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    <span className="sr-only">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <span className="text-xs text-muted-foreground">Social profiles are placeholders.</span>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} The Little Whisk. A fictional café. USD prices approximate at 1 USD = ₹{INR_PER_USD}.</p>
          <a href="#home" className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-semibold text-foreground transition hover:border-primary hover:text-primary">
            <ArrowUp className="size-4" aria-hidden="true" />
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}
