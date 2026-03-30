import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { CategoriesSection } from "@/components/categories-section"
import { FeaturedSection } from "@/components/featured-section"
import { QuizPreviewSection } from "@/components/quiz-preview-section"
import { AnimatedStoriesSection } from "@/components/animated-stories-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <CategoriesSection />
      <FeaturedSection />
      <AnimatedStoriesSection />
      <QuizPreviewSection />
      <Footer />
    </main>
  )
}
