"use client"

import { useState } from "react"
import Link from "next/link"
import { Play, Pause, Volume2, VolumeX, Maximize2, Clock, Eye } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

const animatedStories = [
  {
    id: 1,
    title: "The Birth of Ganesha",
    category: "Mythology",
    duration: "8 min",
    views: "125K",
    description: "Learn how Lord Ganesha came to have an elephant head in this beautifully animated tale.",
    color: "from-amber-500 to-orange-600",
  },
  {
    id: 2,
    title: "Hanuman Crosses the Ocean",
    category: "Ramayana",
    duration: "12 min",
    views: "98K",
    description: "Watch Hanuman take his mighty leap across the ocean to find Sita in Lanka.",
    color: "from-red-500 to-rose-600",
  },
  {
    id: 3,
    title: "Krishna & the Govardhan",
    category: "Mahabharata",
    duration: "10 min",
    views: "156K",
    description: "The young Krishna lifts Mount Govardhan to protect the villagers from Indra&apos;s wrath.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    id: 4,
    title: "Prahlada & Narasimha",
    category: "Puranas",
    duration: "15 min",
    views: "89K",
    description: "The story of young devotee Prahlada and the fierce avatar of Lord Vishnu.",
    color: "from-emerald-500 to-teal-600",
  },
]

export function AnimatedStoriesSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <Badge variant="outline" className="mb-4">
            <Play className="mr-1 h-3 w-3" />
            Animated Learning
          </Badge>
          <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">
            <span className="text-balance">Stories Come to Life</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-muted-foreground">
            Experience the magic of Indian mythology through beautifully animated stories.
            Perfect for learners of all ages.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {animatedStories.map((story) => (
            <Card
              key={story.id}
              className="group cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              onMouseEnter={() => setHoveredCard(story.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className={`relative aspect-video bg-gradient-to-br ${story.color}`}>
                {/* Play Button Overlay */}
                <div className={`absolute inset-0 flex items-center justify-center bg-black/20 transition-opacity ${
                  hoveredCard === story.id ? "opacity-100" : "opacity-0"
                }`}>
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow-lg">
                    <Play className="h-6 w-6 text-foreground ml-1" />
                  </div>
                </div>

                {/* Badge */}
                <div className="absolute left-3 top-3">
                  <Badge className="bg-white/90 text-foreground">{story.category}</Badge>
                </div>

                {/* Duration */}
                <div className="absolute bottom-3 right-3">
                  <div className="flex items-center gap-1 rounded bg-black/60 px-2 py-1 text-xs text-white">
                    <Clock className="h-3 w-3" />
                    {story.duration}
                  </div>
                </div>
              </div>

              <CardContent className="p-4">
                <h3 className="font-serif text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                  {story.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                  {story.description}
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <Eye className="h-3 w-3" />
                  <span>{story.views} views</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button variant="outline" size="lg" asChild>
            <Link href="/animated">
              View All Animated Stories
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
