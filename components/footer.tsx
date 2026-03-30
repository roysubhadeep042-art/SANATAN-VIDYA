import Link from "next/link"
import { Sparkles } from "lucide-react"

const footerLinks = {
  epics: [
    { label: "Mahabharata", href: "/epics/mahabharata" },
    { label: "Ramayana", href: "/epics/ramayana" },
  ],
  scriptures: [
    { label: "Vedas", href: "/scriptures/vedas" },
    { label: "Upanishads", href: "/scriptures/upanishads" },
    { label: "Puranas", href: "/scriptures/puranas" },
  ],
  philosophy: [
    { label: "Samkhya", href: "/philosophy/samkhya" },
    { label: "Yoga", href: "/philosophy/yoga" },
    { label: "Nyaya", href: "/philosophy/nyaya" },
    { label: "Vaisheshika", href: "/philosophy/vaisheshika" },
    { label: "Mimamsa", href: "/philosophy/mimamsa" },
    { label: "Vedanta", href: "/philosophy/vedanta" },
  ],
  history: [
    { label: "Prehistoric Era", href: "/history/prehistoric" },
    { label: "Ancient India", href: "/history/ancient" },
    { label: "Medieval India", href: "/history/medieval" },
    { label: "Modern India", href: "/history/modern" },
  ],
}

export function Footer() {
  return (
    <footer className="border-t bg-sidebar text-sidebar-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                <Sparkles className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="font-serif text-xl font-bold">Sanatan Vidya</span>
            </Link>
            <p className="mt-4 text-sm text-sidebar-foreground/70">
              Explore the timeless wisdom of Indian mythology, philosophy, and history through immersive learning.
            </p>
            <p className="mt-4 text-xs text-sidebar-foreground/50">
              Developed by <span className="font-semibold text-primary">Lera the Kalu</span>
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">Epics</h3>
            <ul className="space-y-2">
              {footerLinks.epics.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-sidebar-foreground/70 hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">Scriptures</h3>
            <ul className="space-y-2">
              {footerLinks.scriptures.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-sidebar-foreground/70 hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">Philosophy</h3>
            <ul className="space-y-2">
              {footerLinks.philosophy.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-sidebar-foreground/70 hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-serif text-lg font-semibold">History</h3>
            <ul className="space-y-2">
              {footerLinks.history.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-sidebar-foreground/70 hover:text-primary">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-sidebar-border pt-8 md:flex-row">
          <p className="text-sm text-sidebar-foreground/50">
            © {new Date().getFullYear()} Sanatan Vidya. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/about" className="text-sm text-sidebar-foreground/70 hover:text-primary">
              About
            </Link>
            <Link href="/quizzes" className="text-sm text-sidebar-foreground/70 hover:text-primary">
              Quizzes
            </Link>
            <Link href="/sages" className="text-sm text-sidebar-foreground/70 hover:text-primary">
              Sages
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
