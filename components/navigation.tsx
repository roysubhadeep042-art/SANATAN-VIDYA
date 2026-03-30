"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, BookOpen, Scroll, Users, History, Brain, HelpCircle, Sparkles, Trophy } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const navItems = [
  {
    label: "Epics",
    href: "/epics",
    icon: BookOpen,
    items: [
      { label: "Mahabharata", href: "/epics/mahabharata" },
      { label: "Ramayana", href: "/epics/ramayana" },
    ],
  },
  {
    label: "Scriptures",
    href: "/scriptures",
    icon: Scroll,
    items: [
      { label: "Vedas", href: "/scriptures/vedas" },
      { label: "Upanishads", href: "/scriptures/upanishads" },
      { label: "Puranas", href: "/scriptures/puranas" },
    ],
  },
  {
    label: "Philosophy",
    href: "/philosophy",
    icon: Brain,
    items: [
      { label: "Samkhya", href: "/philosophy/samkhya" },
      { label: "Yoga", href: "/philosophy/yoga" },
      { label: "Nyaya", href: "/philosophy/nyaya" },
      { label: "Vaisheshika", href: "/philosophy/vaisheshika" },
      { label: "Mimamsa", href: "/philosophy/mimamsa" },
      { label: "Vedanta", href: "/philosophy/vedanta" },
    ],
  },
  {
    label: "History",
    href: "/history",
    icon: History,
    items: [
      { label: "Prehistoric Era", href: "/history/prehistoric" },
      { label: "Ancient India", href: "/history/ancient" },
      { label: "Medieval India", href: "/history/medieval" },
      { label: "Modern India", href: "/history/modern" },
    ],
  },
  {
    label: "Sages",
    href: "/sages",
    icon: Users,
  },
  {
    label: "Quizzes",
    href: "/quiz",
    icon: HelpCircle,
  },
  {
    label: "Leaderboard",
    href: "/leaderboard",
    icon: Trophy,
  },
]

export default function Navigation() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
            <Sparkles className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl font-bold text-foreground">Sanatan Vidya</span>
            <span className="text-[10px] text-muted-foreground">by Lera the Kalu</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) =>
            item.items ? (
              <DropdownMenu key={item.label}>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-1.5 text-sm">
                    <item.icon className="h-4 w-4" />
                    {item.label}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  {item.items.map((subItem) => (
                    <DropdownMenuItem key={subItem.label} asChild>
                      <Link href={subItem.href}>{subItem.label}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button key={item.label} variant="ghost" asChild className="flex items-center gap-1.5 text-sm">
                <Link href={item.href}>
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              </Button>
            )
          )}
        </div>

        <div className="hidden lg:flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/leaderboard">
              <Trophy className="mr-2 h-4 w-4" />
              Leaderboard
            </Link>
          </Button>
          <Button asChild>
            <Link href="/quiz">
              <HelpCircle className="mr-2 h-4 w-4" />
              Take a Quiz
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </nav>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t bg-background lg:hidden">
          <div className="container mx-auto space-y-1 px-4 py-4">
            {navItems.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.href}
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium hover:bg-muted"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
                {item.items && (
                  <div className="ml-6 space-y-1">
                    {item.items.map((subItem) => (
                      <Link
                        key={subItem.label}
                        href={subItem.href}
                        className="block rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
