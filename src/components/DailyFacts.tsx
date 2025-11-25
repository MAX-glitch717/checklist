import { Card } from "@/components/ui/card";
import { BookOpen, Heart, Lightbulb } from "lucide-react";

const facts = [
  {
    category: "Thyroid Health",
    icon: Heart,
    fact: "The thyroid gland produces hormones that regulate metabolism, energy, and mood. With proper management and nutrition, most people with hypothyroidism can live completely normal lives.",
  },
  {
    category: "Hair Growth Cycle",
    icon: Lightbulb,
    fact: "Hair grows in cycles. It can take 3-6 months to see improvements from dietary changes and natural remedies. Be patient and consistent - your body is healing!",
  },
  {
    category: "Selenium Power",
    icon: BookOpen,
    fact: "Just 2-3 Brazil nuts daily provide your complete selenium requirement, essential for converting T4 to active T3 thyroid hormone. Don't eat more as excess selenium can be harmful.",
  },
  {
    category: "Mental Wellness",
    icon: Heart,
    fact: "Studies show that 30 minutes of daily movement (walking, yoga, dancing) can be as effective as medication for mild to moderate depression. Movement heals!",
  },
  {
    category: "Tinnitus Management",
    icon: Lightbulb,
    fact: "About 15-20% of people experience tinnitus. While there's no cure, sound therapy, stress reduction, and proper sleep can significantly reduce its impact on daily life.",
  },
  {
    category: "Nutrition Wisdom",
    icon: BookOpen,
    fact: "Vitamin D deficiency is common in thyroid disorders and depression. 15 minutes of morning sunlight can boost your mood and support thyroid function naturally.",
  },
  {
    category: "Hair Care",
    icon: Heart,
    fact: "Onion juice has been scientifically proven to promote hair regrowth. A study showed 87% of participants saw improvement after 6 weeks of application twice weekly.",
  },
];

export const DailyFacts = () => {
  const today = new Date().getDay();
  const todayFact = facts[today];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Daily Wellness Wisdom</h2>
        <p className="text-muted-foreground">Learn something new every day about your health</p>
      </div>

      <Card className="p-6 bg-gradient-to-br from-primary/10 via-accent/5 to-primary/5 border-primary/20">
        <div className="flex items-start gap-4">
          <div className="p-4 rounded-full bg-primary/20">
            <todayFact.icon className="w-7 h-7 text-primary" />
          </div>
          <div className="flex-1">
            <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-3">
              {todayFact.category}
            </div>
            <p className="text-foreground leading-relaxed text-lg">{todayFact.fact}</p>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {facts.filter((_, i) => i !== today).slice(0, 6).map((fact, index) => (
          <Card key={index} className="p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <fact.icon className="w-5 h-5 text-accent shrink-0 mt-1" />
              <div>
                <h4 className="font-semibold text-sm text-primary mb-1">{fact.category}</h4>
                <p className="text-sm text-muted-foreground">{fact.fact}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6 bg-secondary/20 border-secondary">
        <h3 className="text-lg font-semibold mb-3 text-foreground flex items-center gap-2">
          <BookOpen className="w-5 h-5" />
          Did You Know?
        </h3>
        <div className="space-y-2 text-sm">
          <p>• <strong>Hypothyroidism</strong> affects about 5% of the population, more common in women</p>
          <p>• <strong>Hair loss</strong> is often temporary with thyroid treatment and proper nutrition</p>
          <p>• <strong>Vegetarian diets</strong> can be perfectly adequate for thyroid health with proper planning</p>
          <p>• <strong>Stress management</strong> is crucial - chronic stress can worsen all these conditions</p>
          <p>• <strong>Consistency</strong> with diet and routine shows results in 2-3 months</p>
        </div>
      </Card>
    </div>
  );
};
