"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { animatedStories } from "@/lib/stories-data";
import { Play, Clock, BookOpen, Sparkles, Filter } from "lucide-react";

const categories = ["All", "Epics", "Mythology"];

export default function StoriesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredStories = selectedCategory === "All" 
    ? animatedStories 
    : animatedStories.filter(story => story.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-b from-primary/10 to-background overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(139,69,19,0.1),transparent_50%)]" />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <Badge variant="secondary" className="mb-4">
              <Sparkles className="w-3 h-3 mr-1" />
              Animated Learning
            </Badge>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
              Animated <span className="text-primary">Stories</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Experience the timeless tales of Indian mythology through beautifully crafted 
              animated narratives. Perfect for learners of all ages.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-4 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-muted-foreground flex-shrink-0" />
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="flex-shrink-0"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Stories Grid */}
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStories.map((story) => (
              <Card key={story.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
                {/* Thumbnail */}
                <div className="relative h-48 bg-gradient-to-br from-primary/20 to-accent/20 overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_30%,rgba(0,0,0,0.3)_100%)]" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-background/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-8 h-8 text-primary ml-1" />
                    </div>
                  </div>
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-background/90 text-foreground hover:bg-background">
                      {story.category}
                    </Badge>
                  </div>
                  <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-background/90 px-2 py-1 rounded text-xs">
                    <Clock className="w-3 h-3" />
                    {story.duration}
                  </div>
                </div>

                <CardHeader className="pb-2">
                  <CardTitle className="font-serif text-xl group-hover:text-primary transition-colors">
                    {story.title}
                  </CardTitle>
                  <CardDescription className="text-sm font-medium text-primary/80">
                    {story.subtitle}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {story.description}
                  </p>
                  
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-3 h-3" />
                      <span>{story.scenes.length} Scenes</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      <span>{story.lessons.length} Lessons</span>
                    </div>
                  </div>

                  <Link href={`/stories/${story.id}`}>
                    <Button className="w-full">
                      <Play className="w-4 h-4 mr-2" />
                      Watch Story
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 md:py-16 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold mb-4">Why Learn Through Stories?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Stories have been the traditional way of passing wisdom across generations in India
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="text-center p-6">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Engaging Narratives</h3>
              <p className="text-sm text-muted-foreground">
                Beautifully crafted stories that capture attention and make learning memorable
              </p>
            </Card>
            <Card className="text-center p-6">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Deep Wisdom</h3>
              <p className="text-sm text-muted-foreground">
                Each story contains profound philosophical and spiritual lessons
              </p>
            </Card>
            <Card className="text-center p-6">
              <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                <Play className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Visual Learning</h3>
              <p className="text-sm text-muted-foreground">
                Animated scenes bring ancient tales to life for modern audiences
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
