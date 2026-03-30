"use client"

import Link from "next/link"
import { ArrowLeft, Book, HelpCircle, Play, Flame, Droplets, Leaf } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const mahapuranas = {
  sattvic: [
    { name: "Vishnu Purana", verses: "23,000", deity: "Vishnu", description: "Describes creation, geography, dynasties, and the ten avatars of Vishnu" },
    { name: "Bhagavata Purana", verses: "18,000", deity: "Krishna", description: "Most popular Purana, details the life and teachings of Lord Krishna" },
    { name: "Naradiya Purana", verses: "25,000", deity: "Vishnu", description: "Narrated by Narada, covers festivals, pilgrimages, and philosophy" },
    { name: "Garuda Purana", verses: "19,000", deity: "Vishnu", description: "Deals with death, afterlife, funeral rites, and karma" },
    { name: "Padma Purana", verses: "55,000", deity: "Vishnu", description: "One of the largest, covers creation and many legends" },
    { name: "Varaha Purana", verses: "24,000", deity: "Vishnu", description: "Narrated by Vishnu in his Varaha avatar to Earth goddess" },
  ],
  rajasic: [
    { name: "Brahma Purana", verses: "10,000", deity: "Brahma", description: "Also called Adi Purana, covers creation and pilgrimage sites" },
    { name: "Brahmanda Purana", verses: "12,000", deity: "Brahma", description: "Contains the famous Lalita Sahasranama" },
    { name: "Brahma Vaivarta Purana", verses: "18,000", deity: "Krishna", description: "Focuses on Krishna and Radha, and creation stories" },
    { name: "Markandeya Purana", verses: "9,000", deity: "Various", description: "Contains Devi Mahatmya, stories of sage Markandeya" },
    { name: "Bhavishya Purana", verses: "14,500", deity: "Surya", description: "Prophetic text covering future events and sun worship" },
    { name: "Vamana Purana", verses: "10,000", deity: "Vishnu", description: "Story of Vamana avatar and various legends" },
  ],
  tamasic: [
    { name: "Shiva Purana", verses: "24,000", deity: "Shiva", description: "Glorifies Shiva, covers his forms, stories, and philosophy" },
    { name: "Linga Purana", verses: "11,000", deity: "Shiva", description: "Focused on Shiva Linga worship and cosmology" },
    { name: "Skanda Purana", verses: "81,000", deity: "Kartikeya", description: "Largest Purana, covers pilgrimages and temples" },
    { name: "Agni Purana", verses: "15,400", deity: "Agni", description: "Encyclopedia covering medicine, grammar, rhetoric, and arts" },
    { name: "Matsya Purana", verses: "14,000", deity: "Vishnu", description: "Narrated by Matsya avatar, covers temple architecture" },
    { name: "Kurma Purana", verses: "17,000", deity: "Vishnu", description: "Narrated by Kurma avatar during the churning of ocean" },
  ],
}

const pancharatnas = [
  {
    name: "Srimad Bhagavatam",
    description: "The crown jewel of Puranas, detailing Krishna's life and divine plays (lilas)",
  },
  {
    name: "Vishnu Purana",
    description: "Systematic presentation of Vaishnava philosophy and cosmology",
  },
  {
    name: "Shiva Purana",
    description: "Complete account of Shiva's legends, philosophy, and worship",
  },
  {
    name: "Devi Bhagavatam",
    description: "Glorification of the Divine Mother in all her forms",
  },
  {
    name: "Markandeya Purana",
    description: "Contains the famous Devi Mahatmya (Durga Saptashati)",
  },
]

export default function PuranasPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-500/10 to-background py-16 md:py-24">
        <div className="container relative mx-auto px-4">
          <Link href="/scriptures" className="mb-6 inline-flex items-center text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Scriptures
          </Link>

          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-4 bg-emerald-500/10 text-emerald-600">Sacred Scripture</Badge>
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
              The Puranas
            </h1>
            <p className="mt-2 font-serif text-xl text-primary">Ancient Encyclopedias of Divine Knowledge</p>
            <p className="mt-6 text-lg text-muted-foreground">
              The Puranas are a vast genre of Hindu literature containing stories about the 
              creation of the universe, genealogies of gods, kings and heroes, philosophy, 
              cosmology, and the practice of dharma.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button asChild>
                <Link href="/quizzes?topic=puranas">
                  <HelpCircle className="mr-2 h-4 w-4" />
                  Take Quiz
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/animated?topic=puranas">
                  <Play className="mr-2 h-4 w-4" />
                  Watch Stories
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Five Characteristics */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-serif text-2xl font-bold">Pancha Lakshana - Five Characteristics</h2>
          <div className="grid gap-4 md:grid-cols-5 max-w-4xl mx-auto">
            {[
              { term: "Sarga", meaning: "Primary creation of the universe" },
              { term: "Pratisarga", meaning: "Secondary creation after dissolution" },
              { term: "Vamsha", meaning: "Genealogy of gods and sages" },
              { term: "Manvantara", meaning: "Cosmic cycles and Manus" },
              { term: "Vamshanucharita", meaning: "Histories of royal dynasties" },
            ].map((item, index) => (
              <Card key={item.term} className="text-center">
                <CardContent className="pt-4">
                  <div className="mx-auto mb-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                    {index + 1}
                  </div>
                  <h3 className="font-serif font-semibold">{item.term}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{item.meaning}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 18 Mahapuranas */}
      <section className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-4 text-center font-serif text-2xl font-bold">The 18 Mahapuranas</h2>
          <p className="mb-8 text-center text-muted-foreground max-w-2xl mx-auto">
            The Mahapuranas are classified into three categories based on the predominant guna (quality) 
            they glorify through their primary deity.
          </p>

          <Tabs defaultValue="sattvic" className="space-y-6">
            <TabsList className="grid w-full max-w-md mx-auto grid-cols-3">
              <TabsTrigger value="sattvic" className="gap-2">
                <Droplets className="h-4 w-4" />
                Sattvic
              </TabsTrigger>
              <TabsTrigger value="rajasic" className="gap-2">
                <Flame className="h-4 w-4" />
                Rajasic
              </TabsTrigger>
              <TabsTrigger value="tamasic" className="gap-2">
                <Leaf className="h-4 w-4" />
                Tamasic
              </TabsTrigger>
            </TabsList>

            {Object.entries(mahapuranas).map(([category, puranas]) => (
              <TabsContent key={category} value={category}>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {puranas.map((purana) => (
                    <Card key={purana.name}>
                      <CardHeader className="pb-2">
                        <div className="flex items-center justify-between">
                          <CardTitle className="font-serif text-lg">{purana.name}</CardTitle>
                          <Badge variant="secondary" className="text-xs">{purana.verses}</Badge>
                        </div>
                        <CardDescription>Primary Deity: {purana.deity}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{purana.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Popular Stories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-serif text-2xl font-bold">Famous Puranic Stories</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
            {[
              { title: "Samudra Manthan", source: "Bhagavata Purana", description: "The churning of the cosmic ocean" },
              { title: "Gajendra Moksha", source: "Bhagavata Purana", description: "Liberation of the elephant king" },
              { title: "Prahlada Charita", source: "Vishnu Purana", description: "Story of devotee Prahlada and Narasimha" },
              { title: "Shiva Vivah", source: "Shiva Purana", description: "Marriage of Shiva and Parvati" },
              { title: "Durga Saptashati", source: "Markandeya Purana", description: "Devi's victory over Mahishasura" },
              { title: "Dhruva Charita", source: "Bhagavata Purana", description: "Young Dhruva's devotion and reward" },
            ].map((story) => (
              <Card key={story.title} className="hover:shadow-md transition-shadow">
                <CardContent className="pt-4">
                  <Badge variant="outline" className="mb-2">{story.source}</Badge>
                  <h3 className="font-serif font-semibold">{story.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{story.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
