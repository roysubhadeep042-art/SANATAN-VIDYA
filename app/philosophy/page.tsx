import Link from "next/link"
import { ArrowRight, Brain, Compass, Eye, Atom, Scale, BookOpen, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const shadDarshanas = [
  {
    id: "samkhya",
    name: "Samkhya",
    founder: "Kapila Muni",
    text: "Samkhya Karika",
    meaning: "Enumeration",
    description: "One of the oldest philosophical systems, it provides a framework of cosmic evolution through the enumeration of 25 tattvas (principles). It distinguishes between Purusha (consciousness) and Prakriti (matter).",
    keyTeachings: [
      "Dualistic - Purusha and Prakriti as independent realities",
      "24 tattvas evolve from Prakriti",
      "Liberation through discriminative knowledge",
      "Three Gunas: Sattva, Rajas, Tamas",
    ],
    icon: Atom,
    color: "from-blue-500/20 to-indigo-500/20",
  },
  {
    id: "yoga",
    name: "Yoga",
    founder: "Patanjali",
    text: "Yoga Sutras",
    meaning: "Union",
    description: "A practical system for achieving union with the divine through discipline of mind and body. Based on Samkhya metaphysics but adds Ishvara (God) as a special Purusha.",
    keyTeachings: [
      "Ashtanga Yoga - Eight-limbed path",
      "Chitta Vritti Nirodha - Stilling mental fluctuations",
      "Five Kleshas (afflictions) cause suffering",
      "Kaivalya - Ultimate liberation",
    ],
    icon: Compass,
    color: "from-purple-500/20 to-pink-500/20",
  },
  {
    id: "nyaya",
    name: "Nyaya",
    founder: "Gautama (Akshapada)",
    text: "Nyaya Sutras",
    meaning: "Logic/Analysis",
    description: "The school of logic and epistemology. It provides the tools for critical thinking and valid reasoning, establishing the methods of acquiring true knowledge.",
    keyTeachings: [
      "Four Pramanas: Perception, Inference, Comparison, Testimony",
      "Sixteen categories of logical analysis",
      "Five-membered syllogism",
      "Liberation through right knowledge",
    ],
    icon: Scale,
    color: "from-emerald-500/20 to-teal-500/20",
  },
  {
    id: "vaisheshika",
    name: "Vaisheshika",
    founder: "Kanada",
    text: "Vaisheshika Sutras",
    meaning: "Particularity",
    description: "An atomistic and pluralistic school focusing on the nature of reality through categorization. It developed an early form of atomic theory.",
    keyTeachings: [
      "Six Padarthas (categories) of reality",
      "Atomic theory - Paramanu",
      "Universe created from eternal atoms",
      "Nine Dravyas (substances)",
    ],
    icon: Eye,
    color: "from-cyan-500/20 to-sky-500/20",
  },
  {
    id: "mimamsa",
    name: "Purva Mimamsa",
    founder: "Jaimini",
    text: "Mimamsa Sutras",
    meaning: "Investigation",
    description: "Focuses on the interpretation of Vedic rituals and their correct performance. Emphasizes karma-kanda (ritual portion) of the Vedas.",
    keyTeachings: [
      "Vedas are eternal and self-valid (apaurusheya)",
      "Dharma known only through Vedic injunctions",
      "Emphasis on ritual action (karma)",
      "Theory of Shabda (verbal testimony)",
    ],
    icon: BookOpen,
    color: "from-amber-500/20 to-orange-500/20",
  },
  {
    id: "vedanta",
    name: "Vedanta",
    founder: "Badarayana",
    text: "Brahma Sutras",
    meaning: "End of Vedas",
    description: "The culmination of Vedic philosophy, focusing on the Upanishads. It explores the nature of Brahman, Atman, and their relationship. Has multiple sub-schools.",
    keyTeachings: [
      "Brahman is the ultimate reality",
      "Three main sub-schools: Advaita, Vishishtadvaita, Dvaita",
      "Liberation through knowledge of Brahman",
      "Interpretation of Upanishadic teachings",
    ],
    icon: Sparkles,
    color: "from-rose-500/20 to-red-500/20",
  },
]

const vedantaSubSchools = [
  {
    name: "Advaita Vedanta",
    founder: "Adi Shankaracharya",
    view: "Non-dualism - Brahman alone is real, the world is appearance (maya), Atman is Brahman",
  },
  {
    name: "Vishishtadvaita",
    founder: "Ramanujacharya",
    view: "Qualified non-dualism - Brahman is real with attributes, souls and world are real but dependent",
  },
  {
    name: "Dvaita",
    founder: "Madhvacharya",
    view: "Dualism - God, souls, and world are eternally distinct realities",
  },
]

export default function PhilosophyPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-indigo-500/10 to-background py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-4">
              <Brain className="mr-1 h-3 w-3" />
              Shad Darshana
            </Badge>
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
              <span className="text-balance">Six Schools of Indian Philosophy</span>
            </h1>
            <p className="mt-6 text-pretty text-lg text-muted-foreground">
              The Shad Darshanas are six orthodox schools of Hindu philosophy that accept the 
              authority of the Vedas. Each offers a unique perspective on reality, knowledge, 
              and liberation while complementing the others.
            </p>
          </div>
        </div>
      </section>

      {/* Six Schools Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {shadDarshanas.map((school) => (
              <Card key={school.id} className={`relative overflow-hidden bg-gradient-to-br ${school.color} transition-all hover:shadow-lg hover:-translate-y-1`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background/50">
                      <school.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <Badge variant="secondary" className="mb-1">{school.meaning}</Badge>
                      <CardTitle className="font-serif text-xl">{school.name}</CardTitle>
                    </div>
                  </div>
                  <CardDescription className="mt-2">
                    <span className="font-medium">Founder:</span> {school.founder}<br />
                    <span className="font-medium">Key Text:</span> {school.text}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{school.description}</p>
                  
                  <div>
                    <h4 className="mb-2 text-sm font-semibold">Key Teachings:</h4>
                    <ul className="space-y-1">
                      {school.keyTeachings.map((teaching, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
                          <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          {teaching}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button asChild className="w-full" variant="secondary">
                    <Link href={`/philosophy/${school.id}`}>
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Vedanta Sub-schools */}
      <section className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-4 text-center font-serif text-2xl font-bold">Schools of Vedanta</h2>
            <p className="mb-8 text-center text-muted-foreground">
              Vedanta, the most influential of the six schools, has several sub-schools 
              offering different interpretations of the Upanishads.
            </p>
            <div className="space-y-4">
              {vedantaSubSchools.map((school) => (
                <Card key={school.name}>
                  <CardContent className="flex flex-col gap-2 p-4 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="font-serif font-semibold">{school.name}</h3>
                      <p className="text-sm text-muted-foreground">Founded by {school.founder}</p>
                    </div>
                    <p className="text-sm text-muted-foreground md:max-w-md md:text-right">{school.view}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pairs Explanation */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-serif text-2xl font-bold">Complementary Pairs</h2>
          <div className="grid gap-6 md:grid-cols-3 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-lg">Samkhya & Yoga</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Samkhya provides the theoretical framework; Yoga provides the practical path. 
                  Together they offer both understanding and method for liberation.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-lg">Nyaya & Vaisheshika</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Nyaya focuses on logic and epistemology; Vaisheshika on metaphysics and categories. 
                  They complement each other in understanding reality.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-lg">Mimamsa & Vedanta</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Mimamsa interprets the ritual portion of Vedas; Vedanta the philosophical portion. 
                  Together they cover the full scope of Vedic teaching.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  )
}
