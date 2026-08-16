// Free-trial cap for users who haven't set their own API keys yet.
// Override VITE_TRIAL_LIMIT in .env (e.g. to 1) to test the "limit reached" flow locally
// without burning through all trials.
const TRIAL_LIMIT = Number(import.meta.env.VITE_TRIAL_LIMIT) || 4;

const TRIAL_COUNT_STORAGE_KEY = "TRIPMATE_TRIAL_COUNT";
const TRIAL_UPDATED_EVENT = "tripmate-trial-updated";

export function getTrialLimit(): number {
  return TRIAL_LIMIT;
}

export function getTrialCount(): number {
  return Number(localStorage.getItem(TRIAL_COUNT_STORAGE_KEY)) || 0;
}

export function getRemainingTrials(): number {
  return Math.max(0, TRIAL_LIMIT - getTrialCount());
}

export function hasTrialsRemaining(): boolean {
  return getRemainingTrials() > 0;
}

export function recordTrialUsed(): void {
  localStorage.setItem(TRIAL_COUNT_STORAGE_KEY, String(getTrialCount() + 1));
  window.dispatchEvent(new Event(TRIAL_UPDATED_EVENT));
}

export function subscribeToTrialUpdates(callback: () => void): () => void {
  window.addEventListener(TRIAL_UPDATED_EVENT, callback);
  return () => window.removeEventListener(TRIAL_UPDATED_EVENT, callback);
}
