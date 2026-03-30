"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, BookOpen, Scroll, Brain, History } from "lucide-react"
import { Button } from "@/components/ui/button"

const heroTexts = [
  { word: "Mythology", description: "Ancient tales of gods, heroes, and cosmic creation" },
  { word: "Epics", description: "Mahabharata & Ramayana - timeless stories of dharma" },
  { word: "Wisdom", description: "Upanishads, Vedas, and sacred scriptures" },
  { word: "Philosophy", description: "Six schools of profound Indian thought" },
]

export function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroTexts.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative overflow-hidden bg-background">
      {/* Decorative Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23c2410c' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container relative mx-auto px-4 py-20 md:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"></span>
            </span>
            Interactive Learning Platform
          </div>

          <h1 className="font-serif text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
            <span className="text-balance">Discover the Ancient</span>
            <br />
            <span className="relative inline-block text-primary">
              <span key={currentIndex} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                {heroTexts[currentIndex].word}
              </span>
            </span>
            <br />
            <span className="text-balance">of Bharat</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
            {heroTexts[currentIndex].description}. Immerse yourself in the rich heritage of Indian civilization through
            interactive content, quizzes, and animated stories.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" asChild className="gap-2">
              <Link href="/epics">
                Start Exploring
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/quizzes">Take a Quiz</Link>
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { icon: BookOpen, label: "Epic Stories", count: "2+" },
              { icon: Scroll, label: "Scriptures", count: "108+" },
              { icon: Brain, label: "Philosophies", count: "6" },
              { icon: History, label: "Historical Eras", count: "4" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="group rounded-xl border bg-card p-4 transition-colors hover:border-primary/50 hover:bg-primary/5"
              >
                <stat.icon className="mx-auto mb-2 h-6 w-6 text-primary" />
                <div className="font-serif text-2xl font-bold text-foreground">{stat.count}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            className="fill-secondary/50"
          />
        </svg>
      </div>
    </section>
  )
}
