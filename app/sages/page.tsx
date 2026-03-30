"use client"

import { useState } from "react"
import Link from "next/link"
import { Users, BookOpen, Star, Sparkles, Filter, HelpCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const sages = {
  vedic: [
    {
      name: "Vyasa",
      title: "Krishna Dvaipayana",
      period: "Vedic Era",
      contribution: "Compiled the Vedas, authored Mahabharata and Puranas",
      description: "The legendary compiler of the Vedas and author of the Mahabharata. He is also credited with writing the 18 Mahapuranas and the Brahma Sutras.",
      significance: "Called Veda Vyasa for dividing the single Veda into four parts",
    },
    {
      name: "Valmiki",
      title: "Adi Kavi",
      period: "Treta Yuga",
      contribution: "Author of the Ramayana",
      description: "The first poet (Adi Kavi) who composed the Ramayana in Sanskrit. Tradition holds that he invented the shloka meter spontaneously.",
      significance: "Transformed from a dacoit to a sage through devotion",
    },
    {
      name: "Vasishtha",
      title: "Brahmarishi",
      period: "Vedic Era",
      contribution: "One of the Saptarishis, author of Yoga Vasishtha",
      description: "One of the seven great sages (Saptarishis), guru to the Ikshvaku dynasty including Lord Rama. Owner of the divine cow Kamadhenu.",
      significance: "Exemplifies the power of tapas and non-violence",
    },
    {
      name: "Vishwamitra",
      title: "Brahmarishi",
      period: "Vedic Era",
      contribution: "Composed Gayatri Mantra, revealed many Rigvedic hymns",
      description: "Originally a Kshatriya king who became a Brahmarishi through intense penance. Composer of the sacred Gayatri Mantra.",
      significance: "Demonstrates that spiritual status can be attained through effort",
    },
    {
      name: "Narada",
      title: "Devarishi",
      period: "Timeless",
      contribution: "Divine messenger, authored Narada Bhakti Sutras",
      description: "The celestial sage who travels between worlds spreading devotion. Known for his vina and constant chanting of \"Narayana Narayana\".",
      significance: "Patron of musicians and epitome of bhakti",
    },
    {
      name: "Agastya",
      title: "Rishi",
      period: "Vedic Era",
      contribution: "Brought Vedic culture to South India",
      description: "A revered sage who drank the ocean, crossed the Vindhyas, and established Vedic tradition in South India. Author of Agastya Samhita.",
      significance: "Bridge between North and South Indian traditions",
    },
  ],
  philosophical: [
    {
      name: "Adi Shankaracharya",
      title: "Jagadguru",
      period: "788-820 CE",
      contribution: "Established Advaita Vedanta, founded four mathas",
      description: "The great philosopher who revived Hinduism and established Advaita Vedanta. Traveled across India and established four monasteries (mathas).",
      significance: "United diverse Hindu traditions under Vedantic philosophy",
    },
    {
      name: "Ramanujacharya",
      title: "Acharya",
      period: "1017-1137 CE",
      contribution: "Founded Vishishtadvaita philosophy",
      description: "Proponent of Vishishtadvaita (qualified non-dualism). Emphasized bhakti and social reform, opening temples to all castes.",
      significance: "Champion of devotional worship and social equality",
    },
    {
      name: "Madhvacharya",
      title: "Acharya",
      period: "1238-1317 CE",
      contribution: "Founded Dvaita philosophy",
      description: "Founder of Dvaita (dualistic) school of Vedanta. Emphasized the eternal distinction between God and souls.",
      significance: "Established rigorous theistic philosophy",
    },
    {
      name: "Patanjali",
      title: "Maharishi",
      period: "~200 BCE",
      contribution: "Authored Yoga Sutras",
      description: "The great sage who codified yoga philosophy in the Yoga Sutras. Also traditionally credited with works on grammar and Ayurveda.",
      significance: "Father of classical Yoga system",
    },
    {
      name: "Kapila",
      title: "Muni",
      period: "Ancient",
      contribution: "Founded Samkhya philosophy",
      description: "The founder of Samkhya, one of the oldest philosophical systems. His teachings form the theoretical basis for Yoga.",
      significance: "Pioneered systematic analysis of reality",
    },
    {
      name: "Gautama (Aksapada)",
      title: "Rishi",
      period: "~600 BCE",
      contribution: "Founded Nyaya (Logic) school",
      description: "Author of Nyaya Sutras, establishing the school of logic and epistemology that became fundamental to Indian philosophy.",
      significance: "Father of Indian logic and analytical thinking",
    },
  ],
  medieval: [
    {
      name: "Kabir",
      title: "Sant",
      period: "1398-1518 CE",
      contribution: "Bhakti poet, promoted unity of religions",
      description: "Mystic poet and saint whose verses transcend religious boundaries. His dohas are still widely quoted for their spiritual wisdom.",
      significance: "Bridge between Hindu and Islamic traditions",
    },
    {
      name: "Tulsidas",
      title: "Goswami",
      period: "1532-1623 CE",
      contribution: "Authored Ramcharitmanas",
      description: "The great devotee of Rama who composed the Ramcharitmanas in Awadhi, making the Ramayana accessible to common people.",
      significance: "Made Sanskrit epics accessible in vernacular language",
    },
    {
      name: "Mirabai",
      title: "Sant",
      period: "1498-1546 CE",
      contribution: "Bhakti poetess devoted to Krishna",
      description: "The Rajput princess who renounced royalty for devotion to Krishna. Her bhajans are sung across India to this day.",
      significance: "Symbol of unwavering devotion and spiritual freedom",
    },
    {
      name: "Guru Nanak",
      title: "Guru",
      period: "1469-1539 CE",
      contribution: "Founded Sikhism",
      description: "The first Sikh Guru who preached the unity of God and equality of all humans. His teachings form the core of the Guru Granth Sahib.",
      significance: "Pioneer of religious harmony and social equality",
    },
    {
      name: "Chaitanya Mahaprabhu",
      title: "Mahaprabhu",
      period: "1486-1534 CE",
      contribution: "Spread Krishna bhakti, inspired Gaudiya Vaishnavism",
      description: "The ecstatic saint who popularized the chanting of Hare Krishna mahamantra. Considered an incarnation of Krishna by devotees.",
      significance: "Revived devotional movement in Bengal",
    },
    {
      name: "Swami Ramanand",
      title: "Swami",
      period: "1400-1470 CE",
      contribution: "Pioneer of Bhakti movement in North India",
      description: "A Vaishnava saint who opened his teachings to all castes and genders. Teacher of many famous saints including Kabir.",
      significance: "Democratized spiritual teachings",
    },
  ],
  modern: [
    {
      name: "Swami Vivekananda",
      title: "Swami",
      period: "1863-1902 CE",
      contribution: "Introduced Vedanta to the West, founded Ramakrishna Mission",
      description: "The dynamic monk who represented Hinduism at the 1893 Parliament of Religions. Disciple of Ramakrishna Paramahamsa.",
      significance: "Global ambassador of Indian spirituality",
    },
    {
      name: "Ramakrishna Paramahamsa",
      title: "Paramahamsa",
      period: "1836-1886 CE",
      contribution: "Demonstrated unity of religions through practice",
      description: "The mystic of Dakshineswar who practiced multiple religious paths and experienced their essential unity firsthand.",
      significance: "Living example of religious harmony",
    },
    {
      name: "Ramana Maharshi",
      title: "Bhagavan",
      period: "1879-1950 CE",
      contribution: "Revived Advaita through self-inquiry method",
      description: "The sage of Arunachala who taught self-inquiry (\"Who am I?\") as the direct path to self-realization.",
      significance: "Made Advaita Vedanta accessible to modern seekers",
    },
    {
      name: "Paramahansa Yogananda",
      title: "Paramahansa",
      period: "1893-1952 CE",
      contribution: "Spread Kriya Yoga in the West, authored \"Autobiography of a Yogi\"",
      description: "Founder of Self-Realization Fellowship who introduced millions to yoga and meditation through his acclaimed autobiography.",
      significance: "Made yoga accessible globally",
    },
    {
      name: "Sri Aurobindo",
      title: "Rishi",
      period: "1872-1950 CE",
      contribution: "Integral Yoga, spiritual evolution philosophy",
      description: "Freedom fighter turned sage who developed Integral Yoga and the vision of human spiritual evolution. Founded Auroville.",
      significance: "Synthesized spirituality with modern thought",
    },
    {
      name: "A.C. Bhaktivedanta Swami",
      title: "Prabhupada",
      period: "1896-1977 CE",
      contribution: "Founded ISKCON, spread Krishna consciousness globally",
      description: "The founder of the International Society for Krishna Consciousness (ISKCON), bringing Gaudiya Vaishnavism worldwide.",
      significance: "Made Hare Krishna movement a global phenomenon",
    },
  ],
}

export default function SagesPage() {
  const [category, setCategory] = useState("vedic")

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-purple-500/10 to-background py-20">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="outline" className="mb-4">
              <Users className="mr-1 h-3 w-3" />
              Rishis & Saints
            </Badge>
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-5xl lg:text-6xl">
              <span className="text-balance">Great Sages of Bharat</span>
            </h1>
            <p className="mt-6 text-pretty text-lg text-muted-foreground">
              Discover the enlightened souls who shaped Indian spirituality - from the Vedic seers 
              who received divine knowledge to modern masters who brought ancient wisdom to the world.
            </p>

            <div className="mt-8">
              <Button asChild>
                <Link href="/quizzes?topic=sages">
                  <HelpCircle className="mr-2 h-4 w-4" />
                  Test Your Knowledge
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Sages by Era */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <Tabs value={category} onValueChange={setCategory} className="space-y-8">
            <TabsList className="grid w-full max-w-lg mx-auto grid-cols-4">
              <TabsTrigger value="vedic">Vedic</TabsTrigger>
              <TabsTrigger value="philosophical">Philosophical</TabsTrigger>
              <TabsTrigger value="medieval">Medieval</TabsTrigger>
              <TabsTrigger value="modern">Modern</TabsTrigger>
            </TabsList>

            {Object.entries(sages).map(([key, sageList]) => (
              <TabsContent key={key} value={key}>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {sageList.map((sage) => (
                    <Card key={sage.name} className="group hover:shadow-lg transition-shadow">
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary">{sage.period}</Badge>
                          <Star className="h-4 w-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <CardTitle className="font-serif text-xl mt-2">{sage.name}</CardTitle>
                        <CardDescription className="text-primary font-medium">{sage.title}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <p className="text-sm text-muted-foreground">{sage.description}</p>
                        <div className="rounded-lg bg-secondary/50 p-3">
                          <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">
                            Key Contribution
                          </h4>
                          <p className="text-sm">{sage.contribution}</p>
                        </div>
                        <div className="flex items-start gap-2">
                          <Sparkles className="h-4 w-4 shrink-0 text-primary mt-0.5" />
                          <p className="text-xs text-muted-foreground">{sage.significance}</p>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      {/* Saptarishis */}
      <section className="bg-secondary/30 py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-serif text-2xl font-bold">The Saptarishis - Seven Great Sages</h2>
          <p className="mb-8 text-center text-muted-foreground max-w-2xl mx-auto">
            The seven great sages who are the mind-born sons of Brahma and progenitors of humanity. 
            They guide humanity through each cosmic cycle (Manvantara).
          </p>
          <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
            {[
              "Vasishtha",
              "Vishwamitra",
              "Kanva",
              "Bharadvaja",
              "Atri",
              "Vamadeva",
              "Shaunaka",
            ].map((rishi) => (
              <Card key={rishi} className="w-36">
                <CardContent className="p-4 text-center">
                  <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                    <Star className="h-5 w-5 text-primary" />
                  </div>
                  <p className="font-serif font-semibold">{rishi}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Wisdom Quotes */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="mb-8 text-center font-serif text-2xl font-bold">Timeless Wisdom</h2>
          <div className="mx-auto max-w-2xl space-y-6">
            <Card className="bg-primary/5">
              <CardContent className="p-6">
                <blockquote className="border-l-4 border-primary pl-4">
                  <p className="text-lg italic text-muted-foreground mb-2">
                    {"\"Arise, awake, and stop not till the goal is reached.\""}
                  </p>
                  <footer className="text-sm font-semibold">- Swami Vivekananda</footer>
                </blockquote>
              </CardContent>
            </Card>

            <Card className="bg-primary/5">
              <CardContent className="p-6">
                <blockquote className="border-l-4 border-primary pl-4">
                  <p className="text-lg italic text-muted-foreground mb-2">
                    {"\"Your own Self-Realization is the greatest service you can render the world.\""}
                  </p>
                  <footer className="text-sm font-semibold">- Ramana Maharshi</footer>
                </blockquote>
              </CardContent>
            </Card>

            <Card className="bg-primary/5">
              <CardContent className="p-6">
                <blockquote className="border-l-4 border-primary pl-4">
                  <p className="text-lg italic text-muted-foreground mb-2">
                    {"\"Man is made by his belief. As he believes, so he is.\""}
                  </p>
                  <footer className="text-sm font-semibold">- Krishna in Bhagavad Gita (via Vyasa)</footer>
                </blockquote>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  )
}
