import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { RotateCcw } from "lucide-react";

interface ChecklistItem {
  id: string;
  label: string;
  category: string;
}

const checklistData: ChecklistItem[] = [
  { id: "water", label: "Drink 8-10 glasses of water", category: "Hydration" },
  { id: "breakfast", label: "Healthy breakfast with protein", category: "Nutrition" },
  { id: "meditation", label: "10 minutes meditation/breathing", category: "Mental Health" },
  { id: "exercise", label: "30 minutes of gentle exercise", category: "Physical Activity" },
  { id: "medication", label: "Take prescribed medication", category: "Medical" },
  { id: "veggies", label: "Eat colorful vegetables", category: "Nutrition" },
  { id: "scalp", label: "Scalp massage for hair health", category: "Hair Care" },
  { id: "gratitude", label: "Write 3 things I'm grateful for", category: "Mental Health" },
  { id: "sleep", label: "7-8 hours of quality sleep", category: "Rest" },
  { id: "sunlight", label: "15 minutes of morning sunlight", category: "Vitamin D" },
  { id: "avoid-processed", label: "Avoid processed foods", category: "Nutrition" },
  { id: "quiet-time", label: "Tinnitus management exercises", category: "Hearing Care" },
];

export const HealthChecklist = () => {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [completionPercentage, setCompletionPercentage] = useState(0);

  useEffect(() => {
    const stored = localStorage.getItem("wellness-checklist");
    const today = new Date().toDateString();
    const storedDate = localStorage.getItem("wellness-checklist-date");

    if (stored && storedDate === today) {
      setCheckedItems(new Set(JSON.parse(stored)));
    } else {
      localStorage.removeItem("wellness-checklist");
      localStorage.setItem("wellness-checklist-date", today);
    }
  }, []);

  useEffect(() => {
    const percentage = (checkedItems.size / checklistData.length) * 100;
    setCompletionPercentage(Math.round(percentage));
    localStorage.setItem("wellness-checklist", JSON.stringify([...checkedItems]));
  }, [checkedItems]);

  const handleCheck = (id: string) => {
    const newChecked = new Set(checkedItems);
    if (newChecked.has(id)) {
      newChecked.delete(id);
    } else {
      newChecked.add(id);
    }
    setCheckedItems(newChecked);
  };

  const resetChecklist = () => {
    setCheckedItems(new Set());
    localStorage.removeItem("wellness-checklist");
  };

  const groupedItems = checklistData.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, ChecklistItem[]>);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Daily Wellness Checklist</h2>
          <p className="text-muted-foreground">Track your healthy habits every day</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={resetChecklist}
          className="gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </Button>
      </div>

      <Card className="p-6 bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
        <div className="flex items-center justify-between mb-2">
          <span className="font-semibold">Today's Progress</span>
          <span className="text-2xl font-bold text-primary">{completionPercentage}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500 rounded-full"
            style={{ width: `${completionPercentage}%` }}
          />
        </div>
        <p className="text-sm text-muted-foreground mt-2">
          {checkedItems.size} of {checklistData.length} tasks completed
        </p>
      </Card>

      <div className="grid gap-6">
        {Object.entries(groupedItems).map(([category, items]) => (
          <Card key={category} className="p-5">
            <h3 className="font-semibold text-lg mb-4 text-primary">{category}</h3>
            <div className="space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <Checkbox
                    id={item.id}
                    checked={checkedItems.has(item.id)}
                    onCheckedChange={() => handleCheck(item.id)}
                    className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <label
                    htmlFor={item.id}
                    className={`flex-1 cursor-pointer text-sm ${
                      checkedItems.has(item.id)
                        ? "line-through text-muted-foreground"
                        : "text-foreground"
                    }`}
                  >
                    {item.label}
                  </label>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {completionPercentage === 100 && (
        <Card className="p-6 bg-gradient-to-r from-primary/20 to-accent/20 border-primary animate-fade-in">
          <div className="text-center">
            <div className="text-4xl mb-2">🎉</div>
            <h3 className="text-xl font-bold text-foreground mb-2">Amazing Work!</h3>
            <p className="text-muted-foreground">
              You've completed all your wellness tasks for today. Your body thanks you! 💚
            </p>
          </div>
        </Card>
      )}
    </div>
  );
};
