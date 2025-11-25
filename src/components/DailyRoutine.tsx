import { Card } from "@/components/ui/card";
import { Clock, Activity, Brain, Heart, Music, Moon } from "lucide-react";

export const DailyRoutine = () => {
  const routineItems = [
    {
      time: "6:00 AM - 6:30 AM",
      icon: Clock,
      title: "Wake Up & Hydrate",
      activities: [
        "Wake up gently (avoid alarms if possible)",
        "Drink warm water with lemon",
        "5 minutes of deep breathing/meditation",
        "Oil pulling with coconut oil (optional)",
      ],
      color: "bg-primary/10",
    },
    {
      time: "6:30 AM - 7:30 AM",
      icon: Activity,
      title: "Morning Movement",
      activities: [
        "Gentle yoga (focus on thyroid-supporting poses)",
        "20-30 min walk in fresh air/sunlight",
        "Light stretching exercises",
        "Pranayama (breathing exercises)",
      ],
      color: "bg-accent/10",
    },
    {
      time: "10:00 AM - 10:30 AM",
      icon: Brain,
      title: "Mind & Sound Care",
      activities: [
        "Tinnitus relief exercises (jaw relaxation)",
        "Sound therapy or nature sounds",
        "Avoid loud environments",
        "Mindfulness practice (5-10 min)",
      ],
      color: "bg-primary/10",
    },
    {
      time: "2:00 PM - 2:30 PM",
      icon: Heart,
      title: "Afternoon Reset",
      activities: [
        "15-min power nap (if needed)",
        "Gentle scalp massage for hair health",
        "Gratitude journaling",
        "Hydration check",
      ],
      color: "bg-accent/10",
    },
    {
      time: "5:30 PM - 6:30 PM",
      icon: Music,
      title: "Evening Activities",
      activities: [
        "Light walk or yoga",
        "Creative activities (art, music, reading)",
        "Connect with loved ones",
        "Avoid screen time if possible",
      ],
      color: "bg-primary/10",
    },
    {
      time: "9:00 PM - 10:00 PM",
      icon: Moon,
      title: "Wind Down Ritual",
      activities: [
        "Warm bath with Epsom salt",
        "Hair oil massage (coconut/almond oil)",
        "Relaxing music or meditation",
        "Prepare for 7-8 hours of sleep",
      ],
      color: "bg-accent/10",
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Daily Wellness Routine</h2>
        <p className="text-muted-foreground">
          A healing schedule designed for your specific needs
        </p>
      </div>

      <div className="grid gap-4 md:gap-6">
        {routineItems.map((item, index) => (
          <Card
            key={index}
            className={`p-5 border-l-4 ${
              index % 2 === 0 ? "border-l-primary" : "border-l-accent"
            } hover:shadow-md transition-shadow`}
          >
            <div className="flex gap-4">
              <div className={`p-3 rounded-full ${item.color} shrink-0`}>
                <item.icon className="w-5 h-5 text-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mb-3">
                  <h3 className="font-semibold text-lg text-foreground">{item.title}</h3>
                  <span className="text-sm text-muted-foreground">{item.time}</span>
                </div>
                <ul className="space-y-2">
                  {item.activities.map((activity, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-primary mt-1">•</span>
                      <span>{activity}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="p-6 bg-secondary/20 border-secondary">
        <h3 className="text-lg font-semibold mb-3 text-foreground">💡 Important Reminders</h3>
        <div className="space-y-2 text-sm">
          <p>• Listen to your body - adjust timing as needed</p>
          <p>• Consistency is more important than perfection</p>
          <p>• Get 7-8 hours of quality sleep every night</p>
          <p>• Take your thyroid medication as prescribed (if applicable)</p>
          <p>• Limit screen time, especially before bed</p>
        </div>
      </Card>
    </div>
  );
};
