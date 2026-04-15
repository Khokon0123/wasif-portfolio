/**
 * Module-level Lenis singleton so any component (e.g. Navbar) can call
 * scrollTo without prop-drilling or React context.
 */
import type Lenis from "lenis";

let instance: Lenis | null = null;

export function getLenis(): Lenis | null {
  return instance;
}

export function setLenis(l: Lenis | null): void {
  instance = l;
}
