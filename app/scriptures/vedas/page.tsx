"use client"

import Link from "next/link"
import { ArrowLeft, BookOpen, Music, Sparkles, Flame, Shield, HelpCircle, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const vedas = [
  {
    name: "Rigveda",
    meaning: "Knowledge of Hymns",
    description: "The oldest of the four Vedas, containing 1,028 hymns (suktas) dedicated to various deities. It is the foundation of Vedic literature and Hindu philosophy.",
    facts: [
      "Contains 10,600 verses in 10 books (mandalas)",
      "Primary deity: Indra (250 hymns)",
      "Famous for the Gayatri Mantra",
      "Estimated to be composed between 1500-1200 BCE",
    ],
    icon: Sparkles,
    color: "from-orange-500 to-amber-500",
  },
  {
    name: "Yajurveda",
    meaning: "Knowledge of Rituals",
    description: "Contains prose mantras for liturgical purposes, providing instructions for performing yajnas (sacred rituals). It has two recensions: Shukla (White) and Krishna (Black).",
    facts: [
      "Divided into Shukla and Krishna Yajurveda",
      "Contains formulas for rituals",
      "Includes the famous Shanti Mantra",
      "Essential for Vedic priests (Adhvaryu)",
    ],
    icon: Flame,
    color: "from-red-500 to-orange-500",
  },
  {
    name: "Samaveda",
    meaning: "Knowledge of Melodies",
    description: "The Veda of melodies and chants. Most of its verses are derived from the Rigveda but set to musical notations. It is the origin of Indian classical music.",
    facts: [
      "Contains 1,875 verses (1,504 from Rigveda)",
      "Foundation of Indian classical music (Gandharva Veda)",
      "Used by Udgatar priests during rituals",
      "Divided into Purvarchika and Uttararchika",
    ],
    icon: Music,
    color: "from-blue-500 to-indigo-500",
  },
  {
    name: "Atharvaveda",
    meaning: "Knowledge of Atharvan",
    description: "Contains hymns, spells, and incantations for healing, protection, and daily life. It is more focused on practical aspects of life compared to other Vedas.",
    facts: [
      "Contains 730 hymns in 20 books",
      "Includes medicine, magic, and philosophical hymns",
      "Named after sage Atharvan",
      "Contains the famous Prithvi Sukta (hymn to Earth)",
    ],
    icon: Shield,
    color: "from-emerald-500 to-teal-500",
  },
]

const vedaDivisions = [
  {
    name: "Samhitas",
    description: "Collections of mantras and hymns - the core text of each Veda",
  },
  {
    name: "Brahmanas",
    description: "Prose texts explaining the rituals and their significance",
  },
  {
    name: "Aranyakas",
    description: "Forest texts for hermits, bridging rituals and philosophy",
  },
  {
    name: "Upanishads",
    description: "Philosophical texts exploring the nature of reality and self",
  },
]

export default function VedasPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-orange-500/10 to-background py-16 md:py-24">
        <div className="container relative mx-auto px-4">
          <Link href="/scriptures" className="mb-6 inline-flex items-center text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Scriptures
          </Link>

          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-4 bg-orange-500/10 text-orange-600">Sacred Scripture</Badge>
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
              The Four Vedas
            </h1>
            <p className="mt-2 font-serif text-xl text-primary">Apaurusheya - The Eternal Knowledge</p>
            <p className="mt-6 text-lg text-muted-foreground">
              The Vedas are the oldest scriptures of Hinduism, considered to be eternal truths 
              revealed to ancient sages during deep meditation. They form the foundation of 
              Sanatan Dharma and Indian civilization.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button asChild>
                <Link href="/quizzes?topic=vedas">
                  <HelpCircle className="mr-2 h-4 w-4" />
                  Take Quiz
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/animated?topic=vedas">
                  <Play className="mr-2 h-4 w-4" />
                  Watch Videos
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Four Vedas */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-serif text-2xl font-bold">The Four Vedas</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {vedas.map((veda) => (
              <Card key={veda.name} className="relative overflow-hidden">
                <div className={`absolute left-0 top-0 h-full w-1 bg-gradient-to-b ${veda.color}`} />
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${veda.color}`}>
                      <veda.icon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <CardTitle className="font-serif text-xl">{veda.name}</CardTitle>
                      <CardDescription>{veda.meaning}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{veda.description}</p>
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold">Key Facts:</h4>
                    <ul className="space-y-1.5">
                      {veda.facts.map((fact, index) => (
                        <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          {fact}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Structure of Vedas */}
      <section className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center font-serif text-2xl font-bold">Structure of Each Veda</h2>
            <p className="mb-8 text-center text-muted-foreground">
              Each Veda is traditionally divided into four parts, representing a progression 
              from ritual to philosophy.
            </p>
            <div className="space-y-4">
              {vedaDivisions.map((division, index) => (
                <Card key={division.name}>
                  <CardContent className="flex items-center gap-4 p-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="font-serif font-semibold">{division.name}</h3>
                      <p className="text-sm text-muted-foreground">{division.description}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Famous Mantras */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-serif text-2xl font-bold">Sacred Mantras from Vedas</h2>
          <div className="mx-auto max-w-2xl space-y-6">
            <Card className="bg-primary/5">
              <CardContent className="p-6">
                <h3 className="font-serif text-lg font-semibold mb-2">Gayatri Mantra (Rigveda)</h3>
                <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground">
                  <p className="mb-2">
                    Om Bhur Bhuvah Svah<br />
                    Tat Savitur Varenyam<br />
                    Bhargo Devasya Dhimahi<br />
                    Dhiyo Yo Nah Prachodayat
                  </p>
                  <footer className="text-sm not-italic">
                    We meditate on the glory of the Creator who illuminates all realms. 
                    May that divine light enlighten our intellect.
                  </footer>
                </blockquote>
              </CardContent>
            </Card>

            <Card className="bg-primary/5">
              <CardContent className="p-6">
                <h3 className="font-serif text-lg font-semibold mb-2">Shanti Mantra (Yajurveda)</h3>
                <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground">
                  <p className="mb-2">
                    Om Saha Naavavatu<br />
                    Saha Nau Bhunaktu<br />
                    Saha Veeryam Karavaavahai<br />
                    Tejasvi Naavadheetamastu<br />
                    Maa Vidvishaavahai<br />
                    Om Shantih Shantih Shantih
                  </p>
                  <footer className="text-sm not-italic">
                    May we be protected together. May we be nourished together. 
                    May we work together with great energy. May our study be brilliant. 
                    May we not hate each other. Om Peace, Peace, Peace.
                  </footer>
                </blockquote>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  )
}
