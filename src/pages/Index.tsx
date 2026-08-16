import { useState } from "react";
import { Compass, Sparkles } from "lucide-react";
import { TravelForm } from "@/components/TravelForm";
import { TravelItinerary } from "@/components/TravelItinerary";
import { generateTravelPlan, TravelPreferences } from "@/lib/gemini";
import { useToast } from "@/components/ui/use-toast";
import { ModeToggle } from "@/components/mode-toggle";
import { Badge } from "@/components/ui/badge";
import { getTrialLimit, hasTrialsRemaining, recordTrialUsed } from "@/lib/trial";
import { useTrialCount } from "@/hooks/use-trial-count";

const Index = () => {
  const [itinerary, setItinerary] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const remainingTrials = useTrialCount();
  const trialLimit = getTrialLimit();

  const handleSubmit = async (preferences: TravelPreferences) => {
    if (!hasTrialsRemaining()) {
      toast({
        title: "Free trials used up",
        description: `You've used all ${trialLimit} free trip plans for this demo. Thanks for trying TripMate AI!`,
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const plan = await generateTravelPlan(preferences);
      setItinerary(plan);
      recordTrialUsed();
      toast({
        title: "Success!",
        description: "Your travel plan has been generated.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate travel plan. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary/5 via-background to-accent/5">
      <div className="container py-16 md:py-20">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center gap-2 flex-wrap mb-8">
            <Badge
              variant={remainingTrials > 0 ? "outline" : "destructive"}
              className="gap-1.5"
            >
              <Sparkles className="h-3 w-3" />
              {remainingTrials > 0
                ? `${remainingTrials} of ${trialLimit} free trials left`
                : "Free trials used up"}
            </Badge>
            <ModeToggle />
          </div>

          <div className="flex flex-col items-center text-center mb-12">
            <Badge variant="secondary" className="mb-4">
              Powered by Gemini AI
            </Badge>
            <div className="flex items-center gap-3 mb-4">
              <Compass className="h-9 w-9 md:h-10 md:w-10 text-primary" />
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-foreground">
                TripMate AI
              </h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-xl">
              Tell us where you want to go and we'll build a personalized,
              AI-powered itinerary — flights included.
            </p>
          </div>

          <div className="space-y-10">
            <TravelForm onSubmit={handleSubmit} isLoading={isLoading} />
            <TravelItinerary itinerary={itinerary} isLoading={isLoading} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
