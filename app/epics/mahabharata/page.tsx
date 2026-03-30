"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, ArrowRight, BookOpen, Users, Swords, ScrollText, Play, HelpCircle, ChevronDown } from "lucide-react"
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

const parvas = [
  { name: "Adi Parva", description: "The Book of the Beginning - Birth of the princes, Shakuntala story" },
  { name: "Sabha Parva", description: "The Book of the Assembly Hall - The dice game and exile" },
  { name: "Vana Parva", description: "The Book of the Forest - Exile in the wilderness" },
  { name: "Virata Parva", description: "The Book of Virata - The thirteenth year in disguise" },
  { name: "Udyoga Parva", description: "The Book of Effort - Preparations for war" },
  { name: "Bhishma Parva", description: "The Book of Bhishma - Contains the Bhagavad Gita" },
  { name: "Drona Parva", description: "The Book of Drona - Drona as commander" },
  { name: "Karna Parva", description: "The Book of Karna - Karna as commander" },
  { name: "Shalya Parva", description: "The Book of Shalya - Shalya as commander, death of Duryodhana" },
  { name: "Sauptika Parva", description: "The Book of the Sleeping Warriors - Night raid" },
  { name: "Stri Parva", description: "The Book of Women - Laments of the widows" },
  { name: "Shanti Parva", description: "The Book of Peace - Bhishma's teachings" },
  { name: "Anushasana Parva", description: "The Book of Instructions - More teachings" },
  { name: "Ashvamedhika Parva", description: "The Book of the Horse Sacrifice" },
  { name: "Ashramavasika Parva", description: "The Book of the Hermitage" },
  { name: "Mausala Parva", description: "The Book of the Clubs - Fall of the Yadavas" },
  { name: "Mahaprasthanika Parva", description: "The Book of the Great Journey" },
  { name: "Svargarohana Parva", description: "The Book of the Ascent to Heaven" },
]

const characters = [
  {
    name: "Krishna",
    role: "Divine Guide",
    description: "The eighth avatar of Lord Vishnu, serves as Arjuna's charioteer and delivers the Bhagavad Gita.",
    side: "Pandavas",
  },
  {
    name: "Arjuna",
    role: "Warrior Prince",
    description: "The third Pandava, greatest archer of his time, and recipient of Krishna's divine teachings.",
    side: "Pandavas",
  },
  {
    name: "Bhishma",
    role: "Grand Patriarch",
    description: "The grandsire who took a vow of celibacy, one of the most powerful warriors in the war.",
    side: "Kauravas",
  },
  {
    name: "Draupadi",
    role: "Queen",
    description: "Wife of the five Pandavas, her humiliation led to the great war.",
    side: "Pandavas",
  },
  {
    name: "Karna",
    role: "Tragic Hero",
    description: "Unknown eldest Pandava, raised as a charioteer's son, loyal friend of Duryodhana.",
    side: "Kauravas",
  },
  {
    name: "Duryodhana",
    role: "Antagonist",
    description: "Eldest Kaurava prince whose jealousy and ambition led to the great war.",
    side: "Kauravas",
  },
  {
    name: "Yudhishthira",
    role: "Dharma Raja",
    description: "Eldest Pandava, known for his unwavering commitment to truth and righteousness.",
    side: "Pandavas",
  },
  {
    name: "Bhima",
    role: "Mighty Warrior",
    description: "Second Pandava, known for his immense strength and love for food.",
    side: "Pandavas",
  },
]

const keyTeachings = [
  {
    title: "Karma Yoga",
    description: "The path of selfless action - perform your duty without attachment to results.",
  },
  {
    title: "Bhakti Yoga",
    description: "The path of devotion - surrender to the divine with love and faith.",
  },
  {
    title: "Jnana Yoga",
    description: "The path of knowledge - realize the true nature of self and reality.",
  },
  {
    title: "Dharma",
    description: "Righteous duty - understanding and fulfilling one's responsibilities.",
  },
]

export default function MahabharataPage() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-red-500/10 via-amber-500/5 to-background py-16 md:py-24">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 20.5V18H0v-2h20v-2H0v-2h20v-2H0V8h20V6H0V4h20V2H0V0h22v20.5h18V22H22v18H20.5V22H0v-1.5h20z' fill='%23c2410c' fill-opacity='0.2'/%3E%3C/svg%3E")`,
          }} />
        </div>

        <div className="container relative mx-auto px-4">
          <Link href="/epics" className="mb-6 inline-flex items-center text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Epics
          </Link>

          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <Badge className="mb-4 bg-red-500/10 text-red-600">Epic</Badge>
              <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
                Mahabharata
              </h1>
              <p className="mt-2 font-serif text-xl text-primary">The Great Epic of the Bharata Dynasty</p>
              <p className="mt-6 text-lg text-muted-foreground">
                The Mahabharata is one of the two major Sanskrit epics of ancient India. 
                With over 100,000 shlokas, it is the longest epic poem ever written - 
                approximately ten times the length of the Iliad and Odyssey combined.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button asChild>
                  <Link href="/quizzes?topic=mahabharata">
                    <HelpCircle className="mr-2 h-4 w-4" />
                    Take Quiz
                  </Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/animated?topic=mahabharata">
                    <Play className="mr-2 h-4 w-4" />
                    Watch Animated
                  </Link>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Shlokas", value: "100,000+", icon: ScrollText },
                { label: "Parvas", value: "18", icon: BookOpen },
                { label: "Characters", value: "1000+", icon: Users },
                { label: "War Days", value: "18", icon: Swords },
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
              <TabsTrigger value="parvas">18 Parvas</TabsTrigger>
              <TabsTrigger value="teachings">Teachings</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-8">
              <div className="grid gap-8 lg:grid-cols-3">
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="font-serif">The Story</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 text-muted-foreground">
                    <p>
                      The Mahabharata tells the story of two sets of cousins - the Pandavas and the Kauravas - 
                      in their struggle for the throne of Hastinapura. The narrative explores complex themes 
                      of dharma (duty), karma (action), and the consequences of choices.
                    </p>
                    <p>
                      The central conflict begins when Yudhishthira, the eldest Pandava, loses his kingdom 
                      and his wife Draupadi in a rigged dice game against Duryodhana. After years of exile 
                      and failed peace negotiations, the cousins meet on the battlefield of Kurukshetra.
                    </p>
                    <p>
                      Before the war begins, Arjuna, the greatest warrior among the Pandavas, is overcome 
                      with doubt and sorrow at the prospect of fighting his own kin. His charioteer, Lord Krishna, 
                      delivers the Bhagavad Gita - a 700-verse discourse on duty, righteousness, and the nature of existence.
                    </p>
                    <p>
                      The war lasts eighteen days, resulting in the destruction of nearly all the warriors 
                      on both sides. The Pandavas emerge victorious, but the victory is bittersweet, 
                      filled with grief for the tremendous loss of life.
                    </p>
                  </CardContent>
                </Card>

                <div className="space-y-4">
                  <Card>
                    <CardHeader>
                      <CardTitle className="font-serif text-lg">Author</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="font-medium">Ved Vyasa</p>
                      <p className="text-sm text-muted-foreground">
                        Sage Vyasa is traditionally credited with composing the Mahabharata. 
                        He is also a character in the epic - grandfather of both the Pandavas and Kauravas.
                      </p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="font-serif text-lg">The Bhagavad Gita</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Found in the Bhishma Parva, the Gita is a 700-verse dialogue between 
                        Krishna and Arjuna, covering yoga, dharma, and spiritual wisdom.
                      </p>
                      <Button variant="link" className="mt-2 h-auto p-0" asChild>
                        <Link href="/scriptures/gita">
                          Learn More <ArrowRight className="ml-1 h-3 w-3" />
                        </Link>
                      </Button>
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
                      character.side === "Pandavas" ? "bg-blue-500/10" : "bg-red-500/10"
                    }`} />
                    <CardHeader>
                      <Badge variant="outline" className="w-fit mb-2">
                        {character.side}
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

            <TabsContent value="parvas" className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif">The 18 Parvas (Books)</CardTitle>
                  <CardDescription>
                    The Mahabharata is divided into 18 parvas, each covering different aspects of the narrative.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {parvas.map((parva, index) => (
                      <AccordionItem key={parva.name} value={`parva-${index}`}>
                        <AccordionTrigger className="hover:no-underline">
                          <div className="flex items-center gap-3">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                              {index + 1}
                            </span>
                            <span className="font-serif">{parva.name}</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent className="pl-11">
                          {parva.description}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="teachings" className="space-y-8">
              <div className="grid gap-6 md:grid-cols-2">
                {keyTeachings.map((teaching) => (
                  <Card key={teaching.title}>
                    <CardHeader>
                      <CardTitle className="font-serif">{teaching.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{teaching.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <Card className="bg-primary/5">
                <CardHeader>
                  <CardTitle className="font-serif">Famous Verses from Bhagavad Gita</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <blockquote className="border-l-4 border-primary pl-4 italic">
                    <p className="text-lg">
                      {"\"Karmanye vadhikaraste Ma Phaleshu Kadachana\""}
                    </p>
                    <footer className="mt-2 text-sm text-muted-foreground">
                      You have the right to work, but never to the fruit of work. - Chapter 2, Verse 47
                    </footer>
                  </blockquote>

                  <blockquote className="border-l-4 border-primary pl-4 italic">
                    <p className="text-lg">
                      {"\"Yada yada hi dharmasya glanir bhavati bharata\""}
                    </p>
                    <footer className="mt-2 text-sm text-muted-foreground">
                      Whenever there is a decline in righteousness, I manifest myself. - Chapter 4, Verse 7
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
