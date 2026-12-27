import { useState } from "react";

/** The same object until its contents change: the page gives a new copy of the site at every step, and a design drawn by its own code must not start again for that. */
export function useSame<T>(value: T): T {
  const [kept, keep] = useState(value);
  if (kept === value || JSON.stringify(kept) === JSON.stringify(value)) return kept;
  keep(value);
  return value;
}
