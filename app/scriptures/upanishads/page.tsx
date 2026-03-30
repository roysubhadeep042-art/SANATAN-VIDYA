"use client"

import Link from "next/link"
import { ArrowLeft, Star, HelpCircle, Play, Lightbulb } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const principalUpanishads = [
  {
    name: "Isha Upanishad",
    veda: "Shukla Yajurveda",
    verses: 18,
    theme: "The Lord pervades all - teaches detachment while engaged in the world",
  },
  {
    name: "Kena Upanishad",
    veda: "Samaveda",
    verses: 35,
    theme: "By whom is the mind directed? Explores the power behind all powers",
  },
  {
    name: "Katha Upanishad",
    veda: "Krishna Yajurveda",
    verses: 119,
    theme: "Dialogue between Nachiketa and Yama on death, soul, and liberation",
  },
  {
    name: "Prashna Upanishad",
    veda: "Atharvaveda",
    verses: 67,
    theme: "Six questions answered by sage Pippalada on cosmic and spiritual truths",
  },
  {
    name: "Mundaka Upanishad",
    veda: "Atharvaveda",
    verses: 64,
    theme: "Two kinds of knowledge - higher (para) and lower (apara)",
  },
  {
    name: "Mandukya Upanishad",
    veda: "Atharvaveda",
    verses: 12,
    theme: "Analysis of Om and four states of consciousness",
  },
  {
    name: "Taittiriya Upanishad",
    veda: "Krishna Yajurveda",
    verses: 31,
    theme: "Five sheaths of existence and the bliss of Brahman",
  },
  {
    name: "Aitareya Upanishad",
    veda: "Rigveda",
    verses: 33,
    theme: "Creation of the world and the nature of Atman",
  },
  {
    name: "Chandogya Upanishad",
    veda: "Samaveda",
    verses: 154,
    theme: "Teaches Tat Tvam Asi (You are That) - identity of self and Brahman",
  },
  {
    name: "Brihadaranyaka Upanishad",
    veda: "Shukla Yajurveda",
    verses: 435,
    theme: "Largest Upanishad - comprehensive teaching on Brahman and Atman",
  },
]

const mahavakyas = [
  {
    sanskrit: "Prajnanam Brahma",
    english: "Consciousness is Brahman",
    source: "Aitareya Upanishad",
    veda: "Rigveda",
  },
  {
    sanskrit: "Aham Brahmasmi",
    english: "I am Brahman",
    source: "Brihadaranyaka Upanishad",
    veda: "Yajurveda",
  },
  {
    sanskrit: "Tat Tvam Asi",
    english: "You are That",
    source: "Chandogya Upanishad",
    veda: "Samaveda",
  },
  {
    sanskrit: "Ayam Atma Brahma",
    english: "This Self is Brahman",
    source: "Mandukya Upanishad",
    veda: "Atharvaveda",
  },
]

const keyConcepts = [
  {
    term: "Brahman",
    definition: "The ultimate, unchanging reality - the infinite, eternal, all-pervading cosmic principle",
  },
  {
    term: "Atman",
    definition: "The individual self or soul - ultimately identical with Brahman",
  },
  {
    term: "Maya",
    definition: "The illusion that makes the world appear as separate from Brahman",
  },
  {
    term: "Moksha",
    definition: "Liberation from the cycle of birth and death through realization of truth",
  },
  {
    term: "Karma",
    definition: "The law of cause and effect governing actions and their consequences",
  },
  {
    term: "Samsara",
    definition: "The cycle of death and rebirth driven by karma and ignorance",
  },
]

export default function UpanishadsPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-amber-500/10 to-background py-16 md:py-24">
        <div className="container relative mx-auto px-4">
          <Link href="/scriptures" className="mb-6 inline-flex items-center text-sm text-muted-foreground hover:text-primary">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Scriptures
          </Link>

          <div className="mx-auto max-w-3xl text-center">
            <Badge className="mb-4 bg-amber-500/10 text-amber-600">Sacred Scripture</Badge>
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
              The Upanishads
            </h1>
            <p className="mt-2 font-serif text-xl text-primary">Vedanta - The End of the Vedas</p>
            <p className="mt-6 text-lg text-muted-foreground">
              The Upanishads are the philosophical heart of the Vedas, exploring the deepest 
              questions of existence. They teach the identity of Atman (individual self) with 
              Brahman (cosmic reality) - the supreme spiritual knowledge.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button asChild>
                <Link href="/quizzes?topic=upanishads">
                  <HelpCircle className="mr-2 h-4 w-4" />
                  Take Quiz
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/animated?topic=upanishads">
                  <Play className="mr-2 h-4 w-4" />
                  Watch Videos
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Mahavakyas */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-4 text-center font-serif text-2xl font-bold">The Four Mahavakyas</h2>
          <p className="mb-8 text-center text-muted-foreground max-w-2xl mx-auto">
            The Great Sayings - four profound statements from each Veda that encapsulate 
            the essence of Upanishadic wisdom.
          </p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {mahavakyas.map((vakya) => (
              <Card key={vakya.sanskrit} className="text-center">
                <CardContent className="pt-6">
                  <Badge variant="outline" className="mb-3">{vakya.veda}</Badge>
                  <h3 className="font-serif text-lg font-bold text-primary">{vakya.sanskrit}</h3>
                  <p className="mt-2 text-sm font-medium">{vakya.english}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{vakya.source}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Principal Upanishads */}
      <section className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-4 text-center font-serif text-2xl font-bold">The Principal Upanishads</h2>
          <p className="mb-8 text-center text-muted-foreground max-w-2xl mx-auto">
            While there are over 200 Upanishads, these ten are considered the most important, 
            having been commented upon by Adi Shankaracharya.
          </p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {principalUpanishads.map((upanishad) => (
              <Card key={upanishad.name}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="font-serif text-lg">{upanishad.name}</CardTitle>
                    <Badge variant="secondary" className="text-xs">{upanishad.verses} verses</Badge>
                  </div>
                  <CardDescription>{upanishad.veda}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{upanishad.theme}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Key Concepts */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-serif text-2xl font-bold">Key Philosophical Concepts</h2>
          <div className="mx-auto max-w-3xl grid gap-4 md:grid-cols-2">
            {keyConcepts.map((concept) => (
              <Card key={concept.term}>
                <CardContent className="flex items-start gap-3 pt-4">
                  <Lightbulb className="h-5 w-5 shrink-0 text-primary mt-0.5" />
                  <div>
                    <h3 className="font-serif font-semibold">{concept.term}</h3>
                    <p className="text-sm text-muted-foreground">{concept.definition}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Famous Quotes */}
      <section className="bg-primary/5 py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-serif text-2xl font-bold">Timeless Wisdom</h2>
          <div className="mx-auto max-w-2xl space-y-6">
            <blockquote className="border-l-4 border-primary pl-4">
              <p className="text-lg italic text-muted-foreground mb-2">
                {"\"Asato ma sadgamaya, Tamaso ma jyotirgamaya, Mrityor ma amritam gamaya\""}
              </p>
              <footer className="text-sm">
                Lead me from unreal to real, from darkness to light, from death to immortality.
                <cite className="block text-xs text-muted-foreground mt-1">- Brihadaranyaka Upanishad</cite>
              </footer>
            </blockquote>

            <blockquote className="border-l-4 border-primary pl-4">
              <p className="text-lg italic text-muted-foreground mb-2">
                {"\"The Self is smaller than the smallest, greater than the greatest, hidden in the heart of every creature.\""}
              </p>
              <footer className="text-sm">
                <cite className="text-xs text-muted-foreground">- Katha Upanishad</cite>
              </footer>
            </blockquote>
          </div>
        </div>
      </section>
    </main>
  )
}
