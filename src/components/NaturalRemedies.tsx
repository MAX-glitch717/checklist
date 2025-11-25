import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Leaf, Droplets, Wind, Sparkles } from "lucide-react";

export const NaturalRemedies = () => {
  const remedies = [
    {
      condition: "Hypothyroidism",
      icon: Leaf,
      color: "text-primary",
      remedies: [
        {
          title: "Ashwagandha",
          description: "Adaptogenic herb that supports thyroid function and reduces stress. Take 300-500mg daily (consult doctor first).",
          howTo: "Mix powder in warm almond milk before bed or take as supplement",
        },
        {
          title: "Selenium-Rich Foods",
          description: "Brazil nuts (2-3 daily), sunflower seeds support thyroid hormone production.",
          howTo: "Eat 2-3 Brazil nuts every morning with breakfast",
        },
        {
          title: "Coconut Oil",
          description: "Medium-chain fatty acids support metabolism and thyroid function.",
          howTo: "Use 1-2 tbsp for cooking or in morning smoothie",
        },
      ],
    },
    {
      condition: "Hair Loss",
      icon: Sparkles,
      color: "text-accent",
      remedies: [
        {
          title: "Onion Juice Therapy",
          description: "Rich in sulfur, promotes hair regrowth and blood circulation to scalp.",
          howTo: "Apply fresh onion juice to scalp, leave 30 min, wash with mild shampoo. Do 2-3x/week.",
        },
        {
          title: "Fenugreek (Methi) Seeds",
          description: "Packed with proteins and nicotinic acid that promote hair growth.",
          howTo: "Soak overnight, grind into paste, apply to scalp for 30 min before washing.",
        },
        {
          title: "Aloe Vera & Coconut Oil",
          description: "Nourishes scalp, reduces inflammation, promotes hair growth.",
          howTo: "Mix fresh aloe vera gel with coconut oil, massage into scalp, leave for 1 hour.",
        },
        {
          title: "Curry Leaves",
          description: "Rich in amino acids and antioxidants that strengthen hair roots.",
          howTo: "Boil curry leaves in coconut oil, cool and apply to scalp 2x/week.",
        },
      ],
    },
    {
      condition: "Tinnitus & Hearing",
      icon: Wind,
      color: "text-primary",
      remedies: [
        {
          title: "Ginkgo Biloba",
          description: "Improves blood circulation to ears, may reduce tinnitus symptoms.",
          howTo: "Consult doctor for proper dosage - typically 120-240mg daily",
        },
        {
          title: "Garlic Oil Drops",
          description: "Natural anti-inflammatory properties, may help with ear health.",
          howTo: "Warm garlic-infused oil (not hot), put 2-3 drops in ear, consult ENT first",
        },
        {
          title: "Sound Therapy",
          description: "White noise or nature sounds can mask tinnitus.",
          howTo: "Use apps with rain, ocean waves, or gentle music especially before sleep",
        },
        {
          title: "Jaw & Neck Exercises",
          description: "TMJ exercises can reduce tinnitus intensity.",
          howTo: "Gentle jaw rotations, neck stretches 2-3x daily",
        },
      ],
    },
    {
      condition: "Depression & Mood",
      icon: Droplets,
      color: "text-accent",
      remedies: [
        {
          title: "St. John's Wort",
          description: "Natural herb for mild to moderate depression (consult doctor - interacts with medications).",
          howTo: "Tea form or supplement as per healthcare provider's advice",
        },
        {
          title: "Saffron (Kesar)",
          description: "Research shows mood-boosting properties comparable to some medications.",
          howTo: "Soak few strands in warm milk, drink daily",
        },
        {
          title: "Omega-3 Rich Foods",
          description: "Walnuts, flaxseeds, chia seeds support brain health and mood.",
          howTo: "Add 2 tbsp ground flaxseeds to meals daily",
        },
        {
          title: "Morning Sunlight",
          description: "Boosts Vitamin D and serotonin naturally.",
          howTo: "15-20 minutes of direct sunlight exposure between 7-9 AM",
        },
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Natural Healing Remedies</h2>
        <p className="text-muted-foreground">
          Evidence-based natural approaches to support your healing journey
        </p>
        <p className="text-sm text-destructive mt-2">
          ⚠️ Always consult your healthcare provider before starting any new remedy or supplement
        </p>
      </div>

      <div className="grid gap-6">
        {remedies.map((category, index) => (
          <Card key={index} className="p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-full bg-primary/10">
                <category.icon className={`w-6 h-6 ${category.color}`} />
              </div>
              <h3 className="text-2xl font-bold text-foreground">{category.condition}</h3>
            </div>
            
            <Accordion type="single" collapsible className="w-full">
              {category.remedies.map((remedy, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-left">
                    <span className="font-semibold">{remedy.title}</span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-3 pt-2">
                      <p className="text-sm text-muted-foreground">{remedy.description}</p>
                      <div className="p-3 bg-accent/10 rounded-lg border border-accent/20">
                        <p className="text-sm">
                          <strong className="text-foreground">How to use: </strong>
                          {remedy.howTo}
                        </p>
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Card>
        ))}
      </div>

      <Card className="p-6 bg-secondary/20 border-secondary">
        <h3 className="text-lg font-semibold mb-3 text-foreground">🌿 General Wellness Tips</h3>
        <div className="space-y-2 text-sm">
          <p>• <strong>Hydration:</strong> Drink lukewarm water throughout the day</p>
          <p>• <strong>Sleep Hygiene:</strong> Maintain consistent sleep schedule</p>
          <p>• <strong>Stress Management:</strong> Practice daily meditation or yoga</p>
          <p>• <strong>Avoid:</strong> Alcohol, smoking, excessive caffeine</p>
          <p>• <strong>Regular Check-ups:</strong> Monitor thyroid levels, hearing tests as advised</p>
        </div>
      </Card>
    </div>
  );
};
