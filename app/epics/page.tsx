import Link from "next/link"
import { ArrowRight, BookOpen, Sword, Crown, Users, MapPin, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const epics = [
  {
    id: "mahabharata",
    title: "Mahabharata",
    subtitle: "The Great Epic of the Bharata Dynasty",
    description: "The longest epic poem ever written, containing over 100,000 shlokas. It tells the story of the Kurukshetra War and the fates of the Kaurava and Pandava princes. The Bhagavad Gita, one of the most sacred texts, is part of this epic.",
    author: "Vyasa",
    verses: "100,000+",
    chapters: 18,
    keyCharacters: ["Krishna", "Arjuna", "Bhishma", "Draupadi", "Karna", "Duryodhana"],
    keyEvents: ["Dice Game", "Exile", "Kurukshetra War", "Bhagavad Gita"],
    color: "from-red-500/20 to-amber-500/20",
    icon: Sword,
  },
  {
    id: "ramayana",
    title: "Ramayana",
    subtitle: "The Journey of Lord Rama",
    description: "One of the two major Sanskrit epics of ancient India, composed by sage Valmiki. It narrates the life of Rama, prince of Ayodhya, his wife Sita, and his loyal brother Lakshmana. It is a timeless tale of dharma, devotion, and the triumph of good over evil.",
    author: "Valmiki",
    verses: "24,000",
    chapters: 7,
    keyCharacters: ["Rama", "Sita", "Hanuman", "Lakshmana", "Ravana", "Bharata"],
    keyEvents: ["Exile to Forest", "Sita Haran", "Lanka War", "Return to Ayodhya"],
    color: "from-amber-500/20 to-orange-500/20",
    icon: Crown,
  },
]

export default function EpicsPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-primary/10 to-background py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-4">
              <BookOpen className="mr-1 h-3 w-3" />
              Ancient Epics
            </Badge>
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
              <span className="text-balance">The Great Indian Epics</span>
            </h1>
            <p className="mt-6 text-pretty text-lg text-muted-foreground">
              Explore the two monumental epics that have shaped Indian civilization for millennia.
              These timeless narratives contain profound wisdom about dharma, duty, devotion, and the human condition.
            </p>
          </div>
        </div>
      </section>

      {/* Epics Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-2">
            {epics.map((epic) => (
              <Card key={epic.id} className={`relative overflow-hidden bg-gradient-to-br ${epic.color}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <epic.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="font-serif text-2xl">{epic.title}</CardTitle>
                      <CardDescription>{epic.subtitle}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground">{epic.description}</p>

                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="rounded-lg bg-background/50 p-3">
                      <Users className="mx-auto mb-1 h-4 w-4 text-primary" />
                      <div className="text-xs text-muted-foreground">Author</div>
                      <div className="font-medium">{epic.author}</div>
                    </div>
                    <div className="rounded-lg bg-background/50 p-3">
                      <BookOpen className="mx-auto mb-1 h-4 w-4 text-primary" />
                      <div className="text-xs text-muted-foreground">Verses</div>
                      <div className="font-medium">{epic.verses}</div>
                    </div>
                    <div className="rounded-lg bg-background/50 p-3">
                      <Calendar className="mx-auto mb-1 h-4 w-4 text-primary" />
                      <div className="text-xs text-muted-foreground">Parvas/Kandas</div>
                      <div className="font-medium">{epic.chapters}</div>
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-2 text-sm font-semibold">Key Characters</h4>
                    <div className="flex flex-wrap gap-2">
                      {epic.keyCharacters.map((char) => (
                        <Badge key={char} variant="secondary">{char}</Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-2 text-sm font-semibold">Key Events</h4>
                    <div className="flex flex-wrap gap-2">
                      {epic.keyEvents.map((event) => (
                        <Badge key={event} variant="outline">{event}</Badge>
                      ))}
                    </div>
                  </div>

                  <Button asChild className="w-full">
                    <Link href={`/epics/${epic.id}`}>
                      Explore {epic.title}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Facts */}
      <section className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-serif text-2xl font-bold">
            Why Study the Epics?
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Timeless Wisdom",
                description: "Learn about dharma, ethics, and moral values that remain relevant today",
              },
              {
                title: "Cultural Heritage",
                description: "Understand the roots of Indian art, music, dance, and traditions",
              },
              {
                title: "Philosophy",
                description: "Discover profound philosophical teachings embedded in the narratives",
              },
              {
                title: "Life Lessons",
                description: "Apply ancient wisdom to modern challenges and decision-making",
              },
            ].map((item) => (
              <Card key={item.title}>
                <CardHeader>
                  <CardTitle className="font-serif text-lg">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
