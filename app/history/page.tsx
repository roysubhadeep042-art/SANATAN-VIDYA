import Link from "next/link"
import { ArrowRight, History, Landmark, Castle, Building2, MapPin, Calendar, Crown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const historicalEras = [
  {
    id: "prehistoric",
    name: "Prehistoric Era",
    period: "Before 3300 BCE",
    description: "The dawn of Indian civilization, including the Stone Age settlements, early agricultural communities, and the roots of Indian culture.",
    highlights: [
      "Stone Age settlements (Paleolithic to Neolithic)",
      "Mehrgarh - one of the earliest farming settlements",
      "Development of early technologies",
      "Proto-historic rock art",
    ],
    icon: MapPin,
    color: "from-stone-500/20 to-amber-500/20",
  },
  {
    id: "ancient",
    name: "Ancient India",
    period: "3300 BCE - 500 CE",
    description: "The age of great civilizations, from the Indus Valley to the Golden Age of the Gupta Empire. This era saw the birth of major religions and unprecedented cultural achievements.",
    highlights: [
      "Indus Valley Civilization (3300-1300 BCE)",
      "Vedic Period (1500-500 BCE)",
      "Maurya Empire - Chandragupta, Ashoka",
      "Gupta Empire - Golden Age of India",
    ],
    icon: Landmark,
    color: "from-amber-500/20 to-orange-500/20",
  },
  {
    id: "medieval",
    name: "Medieval India",
    period: "500 CE - 1526 CE",
    description: "An era of powerful regional kingdoms, temple architecture, and the arrival of new cultures. The age of Rajputs, Cholas, and the Delhi Sultanate.",
    highlights: [
      "Rajput Kingdoms and their valor",
      "Chola Empire - Maritime power",
      "Vijayanagara Empire",
      "Delhi Sultanate (1206-1526)",
    ],
    icon: Castle,
    color: "from-red-500/20 to-rose-500/20",
  },
  {
    id: "modern",
    name: "Modern India",
    period: "1526 CE - Present",
    description: "From the Mughal Empire through British rule to independence and the Republic of India. The story of struggle, renaissance, and nation-building.",
    highlights: [
      "Mughal Empire - Akbar, Shah Jahan",
      "Maratha Empire",
      "British Raj and Freedom Struggle",
      "Independent India",
    ],
    icon: Building2,
    color: "from-emerald-500/20 to-teal-500/20",
  },
]

const timeline = [
  { year: "~3300 BCE", event: "Indus Valley Civilization begins", era: "Ancient" },
  { year: "~1500 BCE", event: "Vedic Period begins", era: "Ancient" },
  { year: "~563 BCE", event: "Birth of Gautama Buddha", era: "Ancient" },
  { year: "~327 BCE", event: "Alexander invades India", era: "Ancient" },
  { year: "~322 BCE", event: "Maurya Empire founded", era: "Ancient" },
  { year: "~268 BCE", event: "Ashoka becomes emperor", era: "Ancient" },
  { year: "~320 CE", event: "Gupta Empire begins", era: "Ancient" },
  { year: "~712 CE", event: "Arab conquest of Sindh", era: "Medieval" },
  { year: "1206 CE", event: "Delhi Sultanate established", era: "Medieval" },
  { year: "1526 CE", event: "Mughal Empire founded by Babur", era: "Modern" },
  { year: "1757 CE", event: "Battle of Plassey", era: "Modern" },
  { year: "1857 CE", event: "First War of Independence", era: "Modern" },
  { year: "1947 CE", event: "India gains independence", era: "Modern" },
  { year: "1950 CE", event: "Republic of India established", era: "Modern" },
]

export default function HistoryPage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-amber-500/10 to-background py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-4">
              <History className="mr-1 h-3 w-3" />
              Indian History
            </Badge>
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
              <span className="text-balance">Journey Through Time</span>
            </h1>
            <p className="mt-6 text-pretty text-lg text-muted-foreground">
              Explore the rich and diverse history of the Indian subcontinent - from prehistoric 
              settlements to one of the world&apos;s oldest civilizations, through great empires 
              to the modern nation.
            </p>
          </div>
        </div>
      </section>

      {/* Historical Eras */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-serif text-2xl font-bold">Historical Eras</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {historicalEras.map((era) => (
              <Card key={era.id} className={`relative overflow-hidden bg-gradient-to-br ${era.color}`}>
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-background/50">
                      <era.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="font-serif text-xl">{era.name}</CardTitle>
                      <CardDescription className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {era.period}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{era.description}</p>
                  
                  <div>
                    <h4 className="mb-2 text-sm font-semibold">Key Highlights:</h4>
                    <ul className="space-y-1">
                      {era.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button asChild className="w-full">
                    <Link href={`/history/${era.id}`}>
                      Explore {era.name}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-serif text-2xl font-bold">Key Events Timeline</h2>
          <div className="mx-auto max-w-2xl">
            <div className="relative">
              <div className="absolute left-4 top-0 h-full w-0.5 bg-border md:left-1/2 md:-translate-x-1/2" />
              <div className="space-y-8">
                {timeline.map((item, index) => (
                  <div key={item.year} className={`relative flex items-center gap-4 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    <div className={`flex-1 ${index % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <Card className="ml-10 md:ml-0">
                        <CardContent className="p-4">
                          <Badge variant="outline" className="mb-1">{item.era}</Badge>
                          <p className="font-serif font-semibold">{item.year}</p>
                          <p className="text-sm text-muted-foreground">{item.event}</p>
                        </CardContent>
                      </Card>
                    </div>
                    <div className="absolute left-4 flex h-4 w-4 items-center justify-center rounded-full bg-primary md:left-1/2 md:-translate-x-1/2">
                      <div className="h-2 w-2 rounded-full bg-primary-foreground" />
                    </div>
                    <div className="hidden flex-1 md:block" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Great Empires */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-serif text-2xl font-bold">Great Empires of India</h2>
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
            {[
              { name: "Maurya Empire", ruler: "Chandragupta Maurya", period: "322-185 BCE" },
              { name: "Gupta Empire", ruler: "Chandragupta I", period: "320-550 CE" },
              { name: "Chola Empire", ruler: "Vijayalaya", period: "848-1279 CE" },
              { name: "Mughal Empire", ruler: "Babur", period: "1526-1857 CE" },
              { name: "Maratha Empire", ruler: "Shivaji", period: "1674-1818 CE" },
              { name: "Vijayanagara", ruler: "Harihara I", period: "1336-1646 CE" },
              { name: "Kushan Empire", ruler: "Kujula Kadphises", period: "30-375 CE" },
              { name: "Pallava Dynasty", ruler: "Simhavishnu", period: "275-897 CE" },
            ].map((empire) => (
              <Card key={empire.name}>
                <CardContent className="p-4 text-center">
                  <Crown className="mx-auto mb-2 h-6 w-6 text-primary" />
                  <h3 className="font-serif font-semibold">{empire.name}</h3>
                  <p className="text-xs text-muted-foreground">Founded by {empire.ruler}</p>
                  <Badge variant="secondary" className="mt-2">{empire.period}</Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
