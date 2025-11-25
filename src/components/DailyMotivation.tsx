import { Card } from "@/components/ui/card";
import { Sparkles } from "lucide-react";

const motivations = [
  "Your body is healing every single day. Trust the process. 🌱",
  "Small steps lead to big changes. You're doing amazing! 💚",
  "Nourish your body, calm your mind, heal your soul. ✨",
  "Every healthy choice is an act of self-love. You deserve this care. 🌸",
  "Your journey to wellness is unique and beautiful. Keep going! 🦋",
  "Healing takes time, and you have all the time you need. 🌿",
  "You are stronger than you know. Your resilience is inspiring! 💪",
];

export const DailyMotivation = () => {
  const today = new Date().getDay();
  const todayMotivation = motivations[today];

  return (
    <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20 animate-fade-in">
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-full bg-primary/10">
          <Sparkles className="w-6 h-6 text-primary animate-gentle-pulse" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-foreground mb-2">Today's Affirmation</h3>
          <p className="text-foreground/80 leading-relaxed">{todayMotivation}</p>
        </div>
      </div>
    </Card>
  );
};
