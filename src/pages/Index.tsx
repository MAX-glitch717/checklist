import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DailyMotivation } from "@/components/DailyMotivation";
import { DietPlan } from "@/components/DietPlan";
import { DailyRoutine } from "@/components/DailyRoutine";
import { HealthChecklist } from "@/components/HealthChecklist";
import { NaturalRemedies } from "@/components/NaturalRemedies";
import { DailyFacts } from "@/components/DailyFacts";
import { Heart, Utensils, Clock, CheckSquare, Leaf, Lightbulb } from "lucide-react";
import heroImage from "@/assets/wellness-hero.jpg";
const Index = () => {
  const [activeTab, setActiveTab] = useState("home");
  return <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="relative h-[400px] overflow-hidden">
        <img src={heroImage} alt="Fresh healthy vegetables and fruits" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/70 to-background" />
        <div className="relative h-full flex items-center justify-center text-center px-4">
          <div className="max-w-3xl animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-4" style={{
            fontFamily: "'Crimson Pro', serif"
          }}>
              Your Healing Journey Starts Here 🌱
            </h1>
            <p className="text-lg md:text-xl text-foreground/80 mb-2" style={{
            fontFamily: "'Nunito', sans-serif"
          }}>
              Natural wellness for thyroid health, hair care & emotional balance
            </p>
            <p className="text-sm text-muted-foreground">
              Personalized for my cutie {'<3'}     
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {activeTab === "home" && <div className="mb-8 animate-fade-in">
            <DailyMotivation />
          </div>}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 lg:grid-cols-6 mb-8 bg-muted/50 p-1 h-auto">
            <TabsTrigger value="home" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Heart className="w-4 h-4" />
              <span className="hidden sm:inline">Home</span>
            </TabsTrigger>
            <TabsTrigger value="diet" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Utensils className="w-4 h-4" />
              <span className="hidden sm:inline">Diet Plan</span>
            </TabsTrigger>
            <TabsTrigger value="routine" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Clock className="w-4 h-4" />
              <span className="hidden sm:inline">Routine</span>
            </TabsTrigger>
            <TabsTrigger value="checklist" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <CheckSquare className="w-4 h-4" />
              <span className="hidden sm:inline">Checklist</span>
            </TabsTrigger>
            <TabsTrigger value="remedies" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Leaf className="w-4 h-4" />
              <span className="hidden sm:inline">Remedies</span>
            </TabsTrigger>
            <TabsTrigger value="facts" className="gap-2 data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              <Lightbulb className="w-4 h-4" />
              <span className="hidden sm:inline">Learn</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="home" className="animate-fade-in">
            <div className="prose prose-lg max-w-none">
              <div className="bg-card p-8 rounded-lg border border-border shadow-sm">
                <h2 className="text-2xl font-bold mb-4 text-foreground" style={{
                fontFamily: "'Crimson Pro', serif"
              }}>
                  Welcome to Your day to day guide 💚
                </h2>
                <div className="space-y-4 text-muted-foreground" style={{
                fontFamily: "'Nunito', sans-serif"
              }}>
                  <p>
                    This is your personal space for healing and growth. You're taking powerful steps to support
                    your body naturally while managing hypothyroidism, nurturing your hair, caring for your
                    hearing, and supporting your emotional well-being.
                  </p>
                  <p>
                    Everything here is carefully researched and tailored for your specific needs - vegetarian,
                    lactose-free, and focused on natural, sustainable healing.
                  </p>
                  
                  <div className="grid gap-4 md:grid-cols-2 mt-6">
                    <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                      <h3 className="font-semibold text-primary mb-2">🍽️ Nutrition First</h3>
                      <p className="text-sm">
                        Discover thyroid-supporting meals that nourish your body and promote hair health
                      </p>
                    </div>
                    <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
                      <h3 className="font-semibold text-accent mb-2">⏰ Daily Rhythm</h3>
                      <p className="text-sm">
                        Follow a healing routine that balances your hormones and calms your mind
                      </p>
                    </div>
                    <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                      <h3 className="font-semibold text-primary mb-2">✅ Track Progress</h3>
                      <p className="text-sm">
                        Build healthy habits with daily checklists that keep you motivated
                      </p>
                    </div>
                    <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
                      <h3 className="font-semibold text-accent mb-2">🌿 Natural Healing</h3>
                      <p className="text-sm">
                        Learn evidence-based natural remedies that support your journey
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 p-6 bg-secondary/20 rounded-lg border border-secondary">
                    <h3 className="font-semibold text-lg mb-3 text-foreground">Remember:</h3>
                    <ul className="space-y-2 text-sm">
                      <li>✨ Healing is not linear - some days will be better than others, and that's okay</li>
                      <li>💪 You are stronger than you think. Every small step counts</li>
                      <li>🌱 Be patient with your body. Natural healing takes time but the results last</li>
                      <li>❤️ Self-compassion is part of healing. Treat yourself with kindness</li>
                      <li>👩‍⚕️ Always work with your healthcare providers alongside these natural approaches</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="diet" className="animate-fade-in">
            <DietPlan />
          </TabsContent>

          <TabsContent value="routine" className="animate-fade-in">
            <DailyRoutine />
          </TabsContent>

          <TabsContent value="checklist" className="animate-fade-in">
            <HealthChecklist />
          </TabsContent>

          <TabsContent value="remedies" className="animate-fade-in">
            <NaturalRemedies />
          </TabsContent>

          <TabsContent value="facts" className="animate-fade-in">
            <DailyFacts />
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <footer className="bg-muted/30 border-t border-border mt-16 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm text-muted-foreground mb-2">
            Made with 💚 for your healing journey
          </p>
          <p className="text-xs text-muted-foreground">
        </p>
        </div>
      </footer>
    </div>;
};
export default Index;