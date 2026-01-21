import { createClient } from "@/lib/supabase/server";
import { Suspense } from "react";
import StrategyCard from "@/components/strategy-card";
import type { Database } from "@/lib/supabase/database.types";

type Strategy = Database['public']['Tables']['oblique_strategies']['Row'];

async function StrategiesData() {
  const supabase = await createClient();
  
  // Get the total count of strategies
  const { count } = await supabase
    .from("oblique_strategies")
    .select("*", { count: "exact", head: true });

  if (!count || count === 0) {
    return (
      <div className="flex items-center justify-center flex-1">
        <p>No strategies available</p>
      </div>
    );
  }

  // Generate a random offset
  const randomOffset = Math.floor(Math.random() * count);

  // Fetch only one random strategy
  const { data: randomStrategy } = await supabase
    .from("oblique_strategies")
    .select()
    .range(randomOffset, randomOffset)
    .single();

  if (!randomStrategy) {
    return (
      <div className="flex items-center justify-center flex-1">
        <p>No strategies available</p>
      </div>
    );
  }

  return <StrategyCard initialStrategy={randomStrategy} />;
}

export default function Strategies() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center flex-1 gap-2">
        <span>Loading strategies...</span>
      </div>
    }>
      <StrategiesData />
    </Suspense>
  );
}
