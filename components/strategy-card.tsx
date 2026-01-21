"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { Database } from "@/lib/supabase/database.types";

type Strategy = Database['public']['Tables']['oblique_strategies']['Row'];

interface StrategyCardProps {
  initialStrategy: Strategy;
}

async function fetchRandomStrategy(): Promise<Strategy | null> {
  const supabase = createClient();
  
  // Get the total count of strategies
  const { count } = await supabase
    .from("oblique_strategies")
    .select("*", { count: "exact", head: true });

  if (!count || count === 0) {
    return null;
  }

  // Generate a random offset
  const randomOffset = Math.floor(Math.random() * count);

  // Fetch only one random strategy
  const { data: randomStrategy } = await supabase
    .from("oblique_strategies")
    .select()
    .range(randomOffset, randomOffset)
    .single();

  return randomStrategy || null;
}

export default function StrategyCard({ initialStrategy }: StrategyCardProps) {
  const [currentStrategy, setCurrentStrategy] = useState<Strategy>(initialStrategy);
  const [isGettingAnother, setIsGettingAnother] = useState(false);

  const handleGetAnother = async () => {
    setIsGettingAnother(true);
    try {
      const newStrategy = await fetchRandomStrategy();
      if (newStrategy) {
        setCurrentStrategy(newStrategy);
      }
    } catch (error) {
      console.error('Failed to fetch new strategy:', error);
    } finally {
      setIsGettingAnother(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center gap-6 flex-1 p-8">
      <Card className="w-full max-w-md">
        <CardContent className="pt-6 flex flex-col items-center gap-4">
          <p className="text-center text-lg">{currentStrategy.content}</p>
        </CardContent>
      </Card>
      
      <div className="flex items-center gap-4">
        <Button
          size="icon"
          variant="outline"
          className="w-12 h-12"
          onClick={() => {
            // Future functionality for liking/favoriting
            console.log('Heart clicked');
          }}
        >
          <Heart className="w-8 h-8" />
        </Button>
        
        <Button 
          onClick={handleGetAnother} 
          size="lg" 
          disabled={isGettingAnother}
          className="min-w-[120px]"
        >
          {isGettingAnother ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Loading...
            </>
          ) : (
            'Get Another'
          )}
        </Button>
      </div>
    </div>
  );
}
