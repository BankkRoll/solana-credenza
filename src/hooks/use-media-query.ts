"use client";

/**
 * @fileoverview Media query hook for responsive behavior.
 * @module @solana-credenza/hooks/use-media-query
 */

import * as React from "react";

/**
 * Hook to detect if a media query matches.
 *
 * @param query - The media query string to evaluate
 * @returns Whether the media query currently matches
 *
 * @example
 * ```tsx
 * const isDesktop = useMediaQuery("(min-width: 768px)");
 *
 * return isDesktop ? <Dialog /> : <Drawer />;
 * ```
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = React.useState<boolean>(false);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia(query);

    // Set initial value
    setMatches(mediaQuery.matches);

    // Create event handler
    const handleChange = (event: MediaQueryListEvent): void => {
      setMatches(event.matches);
    };

    // Add listener
    mediaQuery.addEventListener("change", handleChange);

    // Cleanup
    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, [query]);

  return matches;
}

/**
 * Default desktop breakpoint query.
 * Components render as Dialog on desktop (768px+) and Drawer on mobile.
 */
export const DESKTOP_QUERY = "(min-width: 768px)" as const;
