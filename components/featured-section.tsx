"use client"

import Link from "next/link"
import { ArrowRight, Play, BookOpen, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

const featuredContent = [
  {
    title: "The Bhagavad Gita",
    subtitle: "Song of the Divine",
    description: "Discover the timeless dialogue between Arjuna and Krishna on the battlefield of Kurukshetra. Learn about dharma, karma, and the path to liberation.",
    category: "Scripture",
    image: "/images/gita.jpg",
    href: "/epics/mahabharata",
    chapters: 18,
    verses: 700,
  },
  {
    title: "Samudra Manthan",
    subtitle: "The Churning of the Ocean",
    description: "Experience the cosmic tale of devas and asuras working together to churn the ocean of milk, yielding treasures and the nectar of immortality.",
    category: "Mythology",
    image: "/images/samudra.jpg",
    href: "/scriptures/puranas",
    animated: true,
  },
  {
    title: "Adi Shankaracharya",
    subtitle: "The Great Philosopher",
    description: "Journey through the life of the 8th-century sage who revived Hinduism and established the Advaita Vedanta philosophy across India.",
    category: "Sages",
    image: "/images/shankara.jpg",
    href: "/sages",
  },
]

export function FeaturedSection() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <Badge variant="outline" className="mb-4">
              <Sparkles className="mr-1 h-3 w-3" />
              Featured Learning
            </Badge>
            <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
              <span className="text-balance">Begin Your Journey</span>
            </h2>
          </div>
          <Button variant="outline" asChild>
            <Link href="/epics">
              View All Content
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {featuredContent.map((content, index) => (
            <Link key={content.title} href={content.href} className="group">
              <article className={`relative overflow-hidden rounded-2xl ${index === 0 ? "lg:row-span-2" : ""}`}>
                {/* Background Pattern */}
                <div className={`absolute inset-0 bg-gradient-to-br ${
                  index === 0 ? "from-primary/20 via-primary/10 to-accent/20" :
                  index === 1 ? "from-amber-500/20 via-orange-500/10 to-red-500/20" :
                  "from-emerald-500/20 via-teal-500/10 to-cyan-500/20"
                }`} />
                
                <div className="relative p-6 md:p-8">
                  <Badge className="mb-4">{content.category}</Badge>
                  
                  {content.animated && (
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-background/80 px-3 py-1 text-xs">
                      <Play className="h-3 w-3 text-primary" />
                      <span>Animated Story</span>
                    </div>
                  )}

                  <h3 className={`font-serif font-bold text-foreground group-hover:text-primary transition-colors ${
                    index === 0 ? "text-2xl md:text-3xl" : "text-xl"
                  }`}>
                    {content.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-primary">{content.subtitle}</p>
                  <p className={`mt-4 text-muted-foreground ${index === 0 ? "text-base" : "text-sm"}`}>
                    {content.description}
                  </p>

                  {content.chapters && (
                    <div className="mt-6 flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-4 w-4 text-primary" />
                        <span>{content.chapters} Chapters</span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">{content.verses} Verses</span>
                      </div>
                    </div>
                  )}

                  <div className="mt-6">
                    <span className="inline-flex items-center text-sm font-medium text-primary">
                      Explore Now
                      <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
