import { useEffect, useState } from "react";
import { getRemainingTrials, subscribeToTrialUpdates } from "@/lib/trial";

export function useTrialCount(): number {
  const [remaining, setRemaining] = useState(getRemainingTrials());

  useEffect(() => {
    return subscribeToTrialUpdates(() => setRemaining(getRemainingTrials()));
  }, []);

  return remaining;
}
