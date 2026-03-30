"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, BookOpen, Users, Crown, ScrollText, Play, HelpCircle, Heart, MapPin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const kandas = [
  { 
    name: "Bala Kanda", 
    description: "The Book of Youth - Birth and childhood of Rama, marriage to Sita, breaking of Shiva's bow" 
  },
  { 
    name: "Ayodhya Kanda", 
    description: "The Book of Ayodhya - Preparations for Rama's coronation, exile to the forest" 
  },
  { 
    name: "Aranya Kanda", 
    description: "The Book of the Forest - Life in Dandaka forest, encounters with sages, abduction of Sita" 
  },
  { 
    name: "Kishkindha Kanda", 
    description: "The Book of Kishkindha - Alliance with Sugriva, Hanuman's introduction, search for Sita" 
  },
  { 
    name: "Sundara Kanda", 
    description: "The Book of Beauty - Hanuman's leap to Lanka, finding Sita, burning of Lanka" 
  },
  { 
    name: "Yuddha Kanda", 
    description: "The Book of War - The great war in Lanka, defeat of Ravana, rescue of Sita" 
  },
  { 
    name: "Uttara Kanda", 
    description: "The Book of Answers - Return to Ayodhya, later events, Rama's final journey" 
  },
]

const characters = [
  {
    name: "Rama",
    role: "Hero & Avatar",
    description: "The seventh avatar of Lord Vishnu, embodiment of dharma and the ideal man (Maryada Purushottam).",
    alliance: "Hero",
  },
  {
    name: "Sita",
    role: "Divine Consort",
    description: "Daughter of Mother Earth, wife of Rama, symbol of purity and devotion.",
    alliance: "Hero",
  },
  {
    name: "Hanuman",
    role: "Devotee & Warrior",
    description: "Son of Vayu, embodiment of devotion and selfless service, the greatest devotee of Rama.",
    alliance: "Hero",
  },
  {
    name: "Lakshmana",
    role: "Loyal Brother",
    description: "Rama's devoted younger brother who accompanied him throughout the exile.",
    alliance: "Hero",
  },
  {
    name: "Ravana",
    role: "Antagonist",
    description: "Ten-headed demon king of Lanka, great scholar and devotee of Shiva, but consumed by ego.",
    alliance: "Villain",
  },
  {
    name: "Bharata",
    role: "Noble Brother",
    description: "Rama's brother who ruled Ayodhya as a regent, placing Rama's sandals on the throne.",
    alliance: "Hero",
  },
  {
    name: "Jatayu",
    role: "Divine Bird",
    description: "Elderly divine eagle who fought Ravana to save Sita and gave his life.",
    alliance: "Hero",
  },
  {
    name: "Vibhishana",
    role: "Righteous Rakshasa",
    description: "Ravana's brother who sided with Rama due to his commitment to dharma.",
    alliance: "Hero",
  },
]

const keyLocations = [
  { name: "Ayodhya", description: "Capital of Kosala, birthplace and kingdom of Rama" },
  { name: "Mithila", description: "Kingdom of Janaka, birthplace of Sita" },
  { name: "Dandaka Forest", description: "The great forest where Rama spent most of his exile" },
  { name: "Panchavati", description: "Hermitage where Sita was abducted" },
  { name: "Kishkindha", description: "Kingdom of the Vanaras (monkey warriors)" },
  { name: "Lanka", description: "Island kingdom of Ravana, modern-day Sri Lanka" },
]

const virtues = [
  {
    title: "Dharma",
    description: "Righteous duty - Rama's unwavering commitment to truth and duty even at personal cost.",
  },
  {
    title: "Bhakti",
    description: "Devotion - Exemplified by Hanuman's complete surrender and service to Rama.",
  },
  {
    title: "Satya",
    description: "Truth - Keeping one's word, as Rama honored his father's promise despite its injustice.",
  },
  {
    title: "Seva",
    description: "Selfless service - Lakshmana's dedication to serving his brother through all hardships.",
  },
]

export default function RamayanaPage() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-amber-500/10 via-orange-500/5 to-background py-16 md:py-24">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='52' height='26' viewBox='0 0 52 26' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23f59e0b' fill-opacity='0.3'%3E%3Cpath d='M10 10c0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6h2c0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4v2c-3.314 0-6-2.686-6-6 0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6zm25.464-1.95l8.486 8.486-1.414 1.414-8.486-8.486 1.414-1.414z' /%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container relative mx-auto px-4">
          <Link href="/epics" className="mb-6 inline-flex items-center text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Epics
          </Link>

          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <Badge className="mb-4 bg-amber-500/10 text-amber-600">Epic</Badge>
              <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
                Ramayana
              </h1>
              <p className="mt-2 font-serif text-xl text-primary">The Journey of Lord Rama</p>
              <p className="mt-6 text-lg text-muted-foreground">
                The Ramayana is one of the two major Sanskrit epics of ancient India, 
                attributed to sage Valmiki. This timeless narrative teaches the eternal 
                values of dharma, devotion, and the triumph of good over evil.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild>
                  <Link href="/quizzes?topic=ramayana">
                    <HelpCircle className="mr-2 h-4 w-4" />
                    Take Quiz
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/animated?topic=ramayana">
                    <Play className="mr-2 h-4 w-4" />
                    Watch Animated
                  </Link>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Shlokas", value: "24,000", icon: ScrollText },
                { label: "Kandas", value: "7", icon: BookOpen },
                { label: "Characters", value: "300+", icon: Users },
                { label: "Years in Exile", value: "14", icon: Crown },
              ].map((stat) => (
                <Card key={stat.label} className="bg-background/50 backdrop-blur">
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <stat.icon className="mb-2 h-6 w-6 text-primary" />
                    <div className="font-serif text-2xl font-bold">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Content Tabs */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
            <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="characters">Characters</TabsTrigger>
              <TabsTrigger value="kandas">7 Kandas</TabsTrigger>
              <TabsTrigger value="virtues">Virtues</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-8">
              <div className="grid gap-8 lg:grid-cols-3">
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="font-serif">The Story</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-muted-foreground">
                    <p>
                      The Ramayana narrates the life of Rama, prince of Ayodhya, whose wife Sita 
                      is abducted by Ravana, the demon king of Lanka. With the help of his brother 
                      Lakshmana, the monkey-god Hanuman, and an army of vanaras, Rama wages a war 
                      against Ravana to rescue Sita.
                    </p>
                    <p>
                      The story begins with King Dasharatha of Ayodhya and his three queens. Through 
                      a divine ritual, four sons are born - Rama, Bharata, Lakshmana, and Shatrughna. 
                      Rama, the eldest, grows to become the ideal prince and marries Sita after 
                      stringing the divine bow of Lord Shiva.
                    </p>
                    <p>
                      On the eve of Rama&apos;s coronation, Queen Kaikeyi demands that her son Bharata 
                      be made king and Rama be exiled for fourteen years. Honoring his father&apos;s word, 
                      Rama willingly departs for the forest, accompanied by Sita and Lakshmana.
                    </p>
                    <p>
                      In the forest, Sita is abducted by Ravana through deception. Rama&apos;s search 
                      leads him to Kishkindha where he allies with Sugriva and meets Hanuman. 
                      After Hanuman discovers Sita in Lanka, a great war ensues, culminating in 
                      Ravana&apos;s defeat and Sita&apos;s rescue.
                    </p>
                  </CardContent>
                </Card>

                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="font-serif text-lg">Author</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="font-medium">Maharishi Valmiki</p>
                      <p className="text-sm text-muted-foreground">
                        Known as the Adi Kavi (first poet), Valmiki composed the Ramayana in Sanskrit. 
                        He also appears in the epic, giving shelter to Sita in his ashram.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="font-serif text-lg">Key Locations</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {keyLocations.slice(0, 4).map((loc) => (
                          <div key={loc.name} className="flex items-start gap-2">
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            <div>
                              <p className="font-medium text-sm">{loc.name}</p>
                              <p className="text-xs text-muted-foreground">{loc.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="characters" className="space-y-8">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {characters.map((character) => (
                  <Card key={character.name} className="relative overflow-hidden">
                    <div className={`absolute right-0 top-0 h-20 w-20 rounded-bl-full ${
                      character.alliance === "Hero" ? "bg-amber-500/10" : "bg-red-500/10"
                    }`} />
                    <CardHeader>
                      <Badge variant="outline" className="w-fit mb-2">
                        {character.alliance}
                      </Badge>
                      <CardTitle className="font-serif">{character.name}</CardTitle>
                      <CardDescription>{character.role}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{character.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="kandas" className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif">The 7 Kandas (Books)</CardTitle>
                  <CardDescription>
                    The Ramayana is divided into seven kandas, each covering different phases of the journey.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {kandas.map((kanda, index) => (
                      <AccordionItem key={kanda.name} value={`kanda-${index}`}>
                        <AccordionTrigger className="hover:no-underline">
                          <div className="flex items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                              {index + 1}
                            </span>
                            <span className="font-serif">{kanda.name}</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pl-11">
                          {kanda.description}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="virtues" className="space-y-8">
              <div className="grid gap-6 md:grid-cols-2">
                {virtues.map((virtue) => (
                  <Card key={virtue.title}>
                    <CardHeader>
                      <div className="flex items-center gap-3">
                        <Heart className="h-5 w-5 text-primary" />
                        <CardTitle className="font-serif">{virtue.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{virtue.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="bg-primary/5">
                <CardHeader>
                  <CardTitle className="font-serif">The Ideal of Maryada Purushottam</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-muted-foreground">
                  <p>
                    Rama is revered as Maryada Purushottam - the best among men who upholds the 
                    boundaries of dharma. His life exemplifies how to conduct oneself as an ideal 
                    son, brother, husband, king, and human being.
                  </p>
                  <blockquote className="border-l-4 border-primary pl-4 italic">
                    <p className="text-lg">
                      {"\"Raghukul reet sada chali aayi, praan jaye par vachan na jaye\""}
                    </p>
                    <footer className="mt-2 text-sm">
                      The tradition of the Raghu clan has always been - one may lose their life, but not their word.
                    </footer>
                  </blockquote>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </main>
  )
}
