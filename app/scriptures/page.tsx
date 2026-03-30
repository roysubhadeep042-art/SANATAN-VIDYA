import Link from "next/link"
import { ArrowRight, BookOpen, Scroll, Sparkles, Star, Book, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const scriptures = [
  {
    id: "vedas",
    title: "The Vedas",
    subtitle: "The Foundation of Sanatan Dharma",
    description: "The oldest scriptures of Hinduism, considered apaurusheya (not of human origin). They contain hymns, philosophical discussions, instructions for rituals, and spiritual knowledge.",
    count: "4 Vedas",
    items: ["Rigveda", "Yajurveda", "Samaveda", "Atharvaveda"],
    color: "from-orange-500/20 to-amber-500/20",
    icon: Sparkles,
  },
  {
    id: "upanishads",
    title: "The Upanishads",
    subtitle: "Philosophical Essence of Vedas",
    description: "The concluding portions of the Vedas dealing with meditation, philosophy, and spiritual knowledge. They explore the nature of Brahman (ultimate reality) and Atman (self).",
    count: "108+ Upanishads",
    items: ["Isha", "Kena", "Katha", "Mundaka", "Mandukya", "Chandogya"],
    color: "from-amber-500/20 to-yellow-500/20",
    icon: Star,
  },
  {
    id: "puranas",
    title: "The Puranas",
    subtitle: "Ancient Encyclopedias",
    description: "A vast genre of literature covering cosmology, genealogies of gods, heroes and sages, folk tales, pilgrimages, temples, medicine, astronomy, and more.",
    count: "18 Mahapuranas",
    items: ["Bhagavata", "Vishnu", "Shiva", "Markandeya", "Garuda", "Brahma"],
    color: "from-emerald-500/20 to-teal-500/20",
    icon: Book,
  },
  {
    id: "itihasas",
    title: "The Itihasas",
    subtitle: "Historical Epics",
    description: "The great historical narratives that teach dharma through storytelling. While categorized separately, they are considered sacred scriptures.",
    count: "2 Major Epics",
    items: ["Mahabharata", "Ramayana"],
    color: "from-red-500/20 to-rose-500/20",
    icon: BookOpen,
  },
  {
    id: "sutras",
    title: "The Sutras",
    subtitle: "Aphoristic Texts",
    description: "Concise texts containing aphorisms covering various subjects - from philosophy (Brahma Sutras) to grammar (Ashtadhyayi) to yoga (Yoga Sutras).",
    count: "Multiple Collections",
    items: ["Brahma Sutras", "Yoga Sutras", "Dharma Sutras", "Grihya Sutras"],
    color: "from-indigo-500/20 to-blue-500/20",
    icon: FileText,
  },
  {
    id: "agamas",
    title: "The Agamas & Tantras",
    subtitle: "Temple & Worship Traditions",
    description: "Texts dealing with temple construction, idol worship, rituals, yoga, and philosophy. They form the basis of temple traditions in Hinduism.",
    count: "28+ Shaiva Agamas",
    items: ["Shaiva Agamas", "Vaishnava Agamas", "Shakta Tantras"],
    color: "from-purple-500/20 to-pink-500/20",
    icon: Scroll,
  },
]

export default function ScripturesPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-amber-500/10 to-background py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-4">
              <Scroll className="mr-1 h-3 w-3" />
              Sacred Texts
            </Badge>
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
              <span className="text-balance">The Sacred Scriptures</span>
            </h1>
            <p className="mt-6 text-pretty text-lg text-muted-foreground">
              Explore the vast ocean of Vedic and Hindu literature - from the primordial Vedas 
              to the encyclopedic Puranas, each text offering unique insights into cosmic truths.
            </p>
          </div>
        </div>
      </section>

      {/* Scriptures Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {scriptures.map((scripture) => (
              <Card key={scripture.id} className={`relative overflow-hidden bg-gradient-to-br ${scripture.color} transition-all hover:shadow-lg hover:-translate-y-1`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background/50">
                      <scripture.icon className="h-5 w-5 text-primary" />
                    </div>
                    <Badge variant="secondary">{scripture.count}</Badge>
                  </div>
                  <CardTitle className="font-serif text-xl mt-3">{scripture.title}</CardTitle>
                  <CardDescription className="font-medium text-primary">
                    {scripture.subtitle}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{scripture.description}</p>
                  
                  <div className="flex flex-wrap gap-1.5">
                    {scripture.items.map((item) => (
                      <Badge key={item} variant="outline" className="bg-background/50">
                        {item}
                      </Badge>
                    ))}
                  </div>

                  <Button asChild className="w-full">
                    <Link href={`/scriptures/${scripture.id}`}>
                      Explore {scripture.title}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Scripture Categories Info */}
      <section className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-2xl font-bold mb-6">Understanding the Classification</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-lg">Shruti</CardTitle>
                  <CardDescription>{"\"That which is heard\""}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    The Vedas and Upanishads are Shruti - revealed knowledge heard by ancient sages 
                    in deep meditation. They are considered eternal and of divine origin.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-lg">Smriti</CardTitle>
                  <CardDescription>{"\"That which is remembered\""}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Puranas, Itihasas, and Sutras are Smriti - texts composed by sages based on 
                    their understanding. They explain and elaborate on Shruti teachings.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
