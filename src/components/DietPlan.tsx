import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Apple, Coffee, Moon, Sun, Utensils } from "lucide-react";

export const DietPlan = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-foreground mb-2">Personalized Diet Plan</h2>
        <p className="text-muted-foreground">
          Thyroid-friendly • Vegetarian • Lactose-free • Hair health focus
        </p>
      </div>

      <Tabs defaultValue="breakfast" className="w-full">
        <TabsList className="grid w-full grid-cols-5 bg-muted/50">
          <TabsTrigger value="breakfast" className="gap-2">
            <Coffee className="w-4 h-4" />
            <span className="hidden sm:inline">Breakfast</span>
          </TabsTrigger>
          <TabsTrigger value="morning-snack" className="gap-2">
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">Mid-Morning</span>
          </TabsTrigger>
          <TabsTrigger value="lunch" className="gap-2">
            <Utensils className="w-4 h-4" />
            <span className="hidden sm:inline">Lunch</span>
          </TabsTrigger>
          <TabsTrigger value="evening-snack" className="gap-2">
            <Apple className="w-4 h-4" />
            <span className="hidden sm:inline">Evening</span>
          </TabsTrigger>
          <TabsTrigger value="dinner" className="gap-2">
            <Moon className="w-4 h-4" />
            <span className="hidden sm:inline">Dinner</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="breakfast" className="mt-6">
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4 text-primary">Morning Nourishment (7:00 AM - 8:00 AM)</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
                <h4 className="font-semibold mb-2">Option 1: Thyroid-Boosting Bowl</h4>
                <ul className="space-y-1 text-sm text-muted-foreground ml-4 list-disc">
                  <li>Oats porridge with almond milk (1 cup)</li>
                  <li>Mixed seeds (pumpkin, sunflower, flax - 2 tbsp)</li>
                  <li>Brazil nuts (2-3 for selenium)</li>
                  <li>Fresh berries or pomegranate</li>
                  <li>Drizzle of honey</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
                <h4 className="font-semibold mb-2">Option 2: Indian Classic</h4>
                <ul className="space-y-1 text-sm text-muted-foreground ml-4 list-disc">
                  <li>Moong dal chilla (2 pieces) with mint chutney</li>
                  <li>Mixed vegetable stuffing (spinach, carrots)</li>
                  <li>Coconut water (1 glass)</li>
                </ul>
              </div>
              <div className="mt-4 p-3 bg-primary/5 rounded-lg border border-primary/20">
                <p className="text-sm">
                  <strong className="text-primary">Why it works:</strong> Rich in selenium, zinc, and B vitamins essential for thyroid function and hair health. Oats provide sustained energy without blood sugar spikes.
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="morning-snack" className="mt-6">
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4 text-primary">Mid-Morning Energy (10:30 AM)</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
                <h4 className="font-semibold mb-2">Nourishing Options</h4>
                <ul className="space-y-1 text-sm text-muted-foreground ml-4 list-disc">
                  <li>Fresh seasonal fruit (apple/pear/guava)</li>
                  <li>Handful of almonds or walnuts (6-8 pieces)</li>
                  <li>Green tea with tulsi</li>
                  <li>OR: Fresh carrot juice with beetroot</li>
                </ul>
              </div>
              <div className="mt-4 p-3 bg-primary/5 rounded-lg border border-primary/20">
                <p className="text-sm">
                  <strong className="text-primary">Benefits:</strong> Vitamin C from fruits aids iron absorption. Nuts provide omega-3 for brain health and mood support.
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="lunch" className="mt-6">
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4 text-primary">Wholesome Lunch (12:30 PM - 1:30 PM)</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
                <h4 className="font-semibold mb-2">Complete Meal Structure</h4>
                <ul className="space-y-1 text-sm text-muted-foreground ml-4 list-disc">
                  <li>Brown rice or quinoa (1 cup) OR 2 multigrain rotis</li>
                  <li>Dal (moong/masoor/toor) - 1 bowl</li>
                  <li>Mixed vegetable sabzi (spinach, broccoli, bell peppers)</li>
                  <li>Cucumber-tomato salad with lemon</li>
                  <li>Homemade coconut chutney</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
                <h4 className="font-semibold mb-2">Special Additions</h4>
                <ul className="space-y-1 text-sm text-muted-foreground ml-4 list-disc">
                  <li>Seaweed (if available) - excellent for iodine</li>
                  <li>Ashwagandha powder in dal (consult doctor first)</li>
                </ul>
              </div>
              <div className="mt-4 p-3 bg-primary/5 rounded-lg border border-primary/20">
                <p className="text-sm">
                  <strong className="text-primary">Thyroid support:</strong> Complex carbs regulate metabolism. Leafy greens provide iron and folate crucial for hair growth and mood.
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="evening-snack" className="mt-6">
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4 text-primary">Evening Refresh (4:00 PM - 5:00 PM)</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
                <h4 className="font-semibold mb-2">Choose One</h4>
                <ul className="space-y-1 text-sm text-muted-foreground ml-4 list-disc">
                  <li>Roasted makhana (fox nuts) with mild spices</li>
                  <li>Sprouts chaat with lemon and herbs</li>
                  <li>Baked sweet potato with cinnamon</li>
                  <li>Herbal tea (chamomile/ginger) with dates</li>
                </ul>
              </div>
              <div className="mt-4 p-3 bg-primary/5 rounded-lg border border-primary/20">
                <p className="text-sm">
                  <strong className="text-primary">Evening wisdom:</strong> Light snacks prevent dinner overeating. Makhana is rich in protein and minerals.
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="dinner" className="mt-6">
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4 text-primary">Light Evening Meal (7:00 PM - 8:00 PM)</h3>
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
                <h4 className="font-semibold mb-2">Dinner Options</h4>
                <ul className="space-y-1 text-sm text-muted-foreground ml-4 list-disc">
                  <li>Vegetable khichdi with ghee (small amount)</li>
                  <li>OR: Vegetable soup with 1-2 rotis</li>
                  <li>Mixed vegetable stir-fry (broccoli, beans, carrots)</li>
                  <li>Raita with cucumber (dairy-free yogurt alternative)</li>
                  <li>Keep dinner light and early</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg bg-accent/10 border border-accent/20">
                <h4 className="font-semibold mb-2">Before Bed (9:00 PM)</h4>
                <ul className="space-y-1 text-sm text-muted-foreground ml-4 list-disc">
                  <li>Golden milk: Turmeric in almond/coconut milk</li>
                  <li>Ashwagandha tea (if recommended by doctor)</li>
                  <li>Helps with sleep and reduces stress</li>
                </ul>
              </div>
              <div className="mt-4 p-3 bg-primary/5 rounded-lg border border-primary/20">
                <p className="text-sm">
                  <strong className="text-primary">Sleep support:</strong> Light dinner aids better sleep. Turmeric reduces inflammation, supporting overall healing.
                </p>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      <Card className="p-6 bg-secondary/20 border-secondary">
        <h3 className="text-lg font-semibold mb-3 text-foreground">🌟 Daily Essentials</h3>
        <div className="space-y-2 text-sm">
          <p>• <strong>Water:</strong> 8-10 glasses throughout the day</p>
          <p>• <strong>Avoid:</strong> Soy products (interfere with thyroid), caffeine after 4 PM, processed foods</p>
          <p>• <strong>Key nutrients:</strong> Selenium, Zinc, Iron, B12 (supplement if needed), Omega-3, Vitamin D</p>
          <p>• <strong>Cooking tip:</strong> Use iodized salt moderately, cook in iron kadhai for iron boost</p>
        </div>
      </Card>
    </div>
  );
};
