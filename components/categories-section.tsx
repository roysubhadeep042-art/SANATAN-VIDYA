"use client"

import Link from "next/link"
import { BookOpen, Scroll, Brain, History, Users, Crown, Flame, Mountain, Sword, Leaf } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const categories = [
  {
    title: "Mahabharata",
    description: "The great epic of the Bharata dynasty - tale of dharma, duty, and the Kurukshetra war",
    icon: Sword,
    href: "/epics/mahabharata",
    color: "bg-red-500/10 text-red-600",
    topics: ["Bhagavad Gita", "Pandavas", "Kauravas", "Krishna"],
  },
  {
    title: "Ramayana",
    description: "The journey of Lord Rama - an epic of virtue, devotion, and the triumph of good over evil",
    icon: Crown,
    href: "/epics/ramayana",
    color: "bg-amber-500/10 text-amber-600",
    topics: ["Rama", "Sita", "Hanuman", "Ravana"],
  },
  {
    title: "Vedas & Upanishads",
    description: "The foundational scriptures of Sanatan Dharma - cosmic knowledge and spiritual wisdom",
    icon: Scroll,
    href: "/scriptures/vedas",
    color: "bg-orange-500/10 text-orange-600",
    topics: ["Rigveda", "Yajurveda", "Samaveda", "Atharvaveda"],
  },
  {
    title: "Puranas",
    description: "Ancient encyclopedic texts covering cosmology, genealogies, legends, and traditions",
    icon: BookOpen,
    href: "/scriptures/puranas",
    color: "bg-emerald-500/10 text-emerald-600",
    topics: ["Vishnu Purana", "Shiva Purana", "Bhagavata Purana"],
  },
  {
    title: "Six Schools of Philosophy",
    description: "The Shad Darshanas - profound systems of Indian philosophical thought",
    icon: Brain,
    href: "/philosophy",
    color: "bg-indigo-500/10 text-indigo-600",
    topics: ["Samkhya", "Yoga", "Nyaya", "Vedanta"],
  },
  {
    title: "Indian History",
    description: "From prehistoric civilizations to modern India - a journey through time",
    icon: History,
    href: "/history",
    color: "bg-cyan-500/10 text-cyan-600",
    topics: ["Indus Valley", "Maurya", "Gupta", "Mughal"],
  },
  {
    title: "Great Sages",
    description: "Rishis, saints, and spiritual masters who shaped Indian wisdom traditions",
    icon: Users,
    href: "/sages",
    color: "bg-purple-500/10 text-purple-600",
    topics: ["Vyasa", "Valmiki", "Shankaracharya", "Patanjali"],
  },
  {
    title: "Deities & Avatars",
    description: "The divine manifestations and their cosmic significance in Hindu traditions",
    icon: Flame,
    href: "/epics",
    color: "bg-rose-500/10 text-rose-600",
    topics: ["Vishnu", "Shiva", "Brahma", "Devi"],
  },
]

export function CategoriesSection() {
  return (
    <section className="bg-secondary/30 py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <Badge variant="outline" className="mb-4">
            <Mountain className="mr-1 h-3 w-3" />
            Explore Topics
          </Badge>
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
            <span className="text-balance">Journey Through Sacred Knowledge</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            Discover the vast ocean of Indian wisdom through carefully curated categories, each offering deep insights into our ancient heritage.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link key={category.title} href={category.href} className="group">
              <Card className="h-full transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1">
                <CardHeader>
                  <div className={`mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg ${category.color}`}>
                    <category.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="font-serif text-xl group-hover:text-primary transition-colors">
                    {category.title}
                  </CardTitle>
                  <CardDescription className="text-sm">
                    {category.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5">
                    {category.topics.map((topic) => (
                      <Badge key={topic} variant="secondary" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
