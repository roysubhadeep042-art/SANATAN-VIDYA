"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getStoryById } from "@/lib/stories-data";
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Home,
  BookOpen,
  Users,
  Lightbulb,
  Volume2,
  VolumeX,
  Maximize2,
  RotateCcw,
  ChevronRight
} from "lucide-react";

export default function StoryPlayerPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const router = useRouter();
  const story = getStoryById(resolvedParams.id);

  const [currentScene, setCurrentScene] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isPlaying || !story) return;

    const sceneDuration = 10000; // 10 seconds per scene for demo
    const progressInterval = 100;
    const progressStep = (progressInterval / sceneDuration) * 100;

    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          // Move to next scene
          if (currentScene < story.scenes.length - 1) {
            setCurrentScene(curr => curr + 1);
            return 0;
          } else {
            setIsPlaying(false);
            return 100;
          }
        }
        return prev + progressStep;
      });
    }, progressInterval);

    return () => clearInterval(timer);
  }, [isPlaying, currentScene, story]);

  if (!story) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle>Story Not Found</CardTitle>
          </CardHeader>
          <CardContent>
            <Button onClick={() => router.push('/stories')} className="w-full">
              <Home className="w-4 h-4 mr-2" />
              Back to Stories
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const scene = story.scenes[currentScene];
  const overallProgress = ((currentScene + progress / 100) / story.scenes.length) * 100;

  const handlePrevScene = () => {
    if (currentScene > 0) {
      setCurrentScene(currentScene - 1);
      setProgress(0);
    }
  };

  const handleNextScene = () => {
    if (currentScene < story.scenes.length - 1) {
      setCurrentScene(currentScene + 1);
      setProgress(0);
    }
  };

  const handleRestart = () => {
    setCurrentScene(0);
    setProgress(0);
    setIsPlaying(false);
  };

  const getMoodGradient = (mood: string) => {
    switch (mood) {
      case 'peaceful': return 'from-green-900/80 via-emerald-800/60 to-teal-900/80';
      case 'dramatic': return 'from-red-900/80 via-orange-800/60 to-amber-900/80';
      case 'mystical': return 'from-purple-900/80 via-indigo-800/60 to-blue-900/80';
      case 'heroic': return 'from-amber-900/80 via-yellow-700/60 to-orange-900/80';
      case 'emotional': return 'from-blue-900/80 via-cyan-800/60 to-slate-900/80';
      default: return 'from-slate-900/80 via-slate-800/60 to-slate-900/80';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Video Player Section */}
      <section className="relative">
        {/* Story Canvas */}
        <div className={`relative aspect-video max-h-[70vh] w-full bg-gradient-to-br ${getMoodGradient(scene.mood)} overflow-hidden`}>
          {/* Animated Background Elements */}
          <div className="absolute inset-0">
            <div className="absolute top-10 left-10 w-32 h-32 rounded-full bg-white/5 animate-pulse" />
            <div className="absolute bottom-20 right-20 w-24 h-24 rounded-full bg-white/5 animate-pulse" style={{ animationDelay: '1s' }} />
            <div className="absolute top-1/2 left-1/4 w-16 h-16 rounded-full bg-white/5 animate-pulse" style={{ animationDelay: '0.5s' }} />
          </div>

          {/* Scene Content */}
          <div className="relative h-full flex flex-col items-center justify-center p-8 text-center text-white">
            <Badge className="mb-4 bg-white/20 text-white hover:bg-white/30">
              Scene {currentScene + 1} of {story.scenes.length}
            </Badge>
            
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 drop-shadow-lg">
              {scene.title}
            </h2>
            
            <p className="text-lg md:text-xl text-white/90 max-w-3xl leading-relaxed drop-shadow">
              {scene.narration}
            </p>

            {/* Character Badges */}
            <div className="flex flex-wrap gap-2 mt-6 justify-center">
              {scene.characters.map((character, idx) => (
                <Badge key={idx} variant="outline" className="border-white/50 text-white">
                  {character}
                </Badge>
              ))}
            </div>

            {/* Setting */}
            <p className="mt-4 text-sm text-white/70 italic">
              {scene.setting}
            </p>
          </div>

          {/* Scene Progress */}
          <div className="absolute bottom-0 left-0 right-0">
            <Progress value={progress} className="h-1 rounded-none bg-white/20" />
          </div>
        </div>

        {/* Controls */}
        <div className="bg-card border-b border-border">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between gap-4">
              {/* Left Controls */}
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={handleRestart}>
                  <RotateCcw className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon" onClick={handlePrevScene} disabled={currentScene === 0}>
                  <SkipBack className="w-4 h-4" />
                </Button>
                <Button 
                  size="icon" 
                  className="w-12 h-12 rounded-full"
                  onClick={() => setIsPlaying(!isPlaying)}
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
                </Button>
                <Button variant="ghost" size="icon" onClick={handleNextScene} disabled={currentScene === story.scenes.length - 1}>
                  <SkipForward className="w-4 h-4" />
                </Button>
              </div>

              {/* Progress Bar */}
              <div className="flex-1 max-w-xl">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-muted-foreground w-16">
                    {currentScene + 1}/{story.scenes.length}
                  </span>
                  <Progress value={overallProgress} className="flex-1" />
                  <span className="text-xs text-muted-foreground w-16 text-right">
                    {story.duration}
                  </span>
                </div>
              </div>

              {/* Right Controls */}
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" onClick={() => setIsMuted(!isMuted)}>
                  {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </Button>
                <Button variant="ghost" size="icon">
                  <Maximize2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story Info Section */}
      <section className="py-8 md:py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <Badge variant="outline" className="mb-3">{story.category}</Badge>
              <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2">{story.title}</h1>
              <p className="text-lg text-primary">{story.subtitle}</p>
              <p className="text-muted-foreground mt-4">{story.description}</p>
            </div>

            <Tabs defaultValue="scenes" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="scenes" className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4" />
                  <span className="hidden sm:inline">Scenes</span>
                </TabsTrigger>
                <TabsTrigger value="characters" className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  <span className="hidden sm:inline">Characters</span>
                </TabsTrigger>
                <TabsTrigger value="lessons" className="flex items-center gap-2">
                  <Lightbulb className="w-4 h-4" />
                  <span className="hidden sm:inline">Lessons</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="scenes" className="mt-6">
                <div className="space-y-3">
                  {story.scenes.map((s, idx) => (
                    <button
                      key={s.id}
                      onClick={() => {
                        setCurrentScene(idx);
                        setProgress(0);
                      }}
                      className={`w-full p-4 rounded-lg border text-left transition-all hover:border-primary/50 ${
                        idx === currentScene ? 'border-primary bg-primary/5' : 'border-border'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                          idx === currentScene ? 'bg-primary text-primary-foreground' : 'bg-muted'
                        }`}>
                          {idx + 1}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium">{s.title}</h4>
                          <p className="text-sm text-muted-foreground">{s.description}</p>
                        </div>
                        {idx === currentScene && (
                          <ChevronRight className="w-5 h-5 text-primary" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="characters" className="mt-6">
                <div className="grid gap-4 md:grid-cols-2">
                  {story.characters.map((character, idx) => (
                    <Card key={idx}>
                      <CardHeader className="pb-2">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <Users className="w-6 h-6 text-primary" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{character.name}</CardTitle>
                            <p className="text-sm text-primary">{character.role}</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm text-muted-foreground">{character.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="lessons" className="mt-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="w-5 h-5 text-yellow-500" />
                      Key Lessons
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {story.lessons.map((lesson, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <span className="text-xs font-medium text-primary">{idx + 1}</span>
                          </div>
                          <p className="text-muted-foreground">{lesson}</p>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* Navigation */}
            <div className="mt-8 flex justify-center">
              <Button variant="outline" onClick={() => router.push('/stories')}>
                <Home className="w-4 h-4 mr-2" />
                Back to All Stories
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
