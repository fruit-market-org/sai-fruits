"use client";

import { useEffect, useRef } from "react";

/** Reveal regardless of observer support after this long. */
const SAFETY_TIMEOUT_MS = 1500;

/** The attribute the stylesheet keys the revealed state off. */
export const REVEALED_ATTRIBUTE = "data-revealed";

interface UseRevealOptions {
  /** Fraction of the element that must be visible before it reveals. */
  threshold?: number;
  rootMargin?: string;
}

/**
 * Marks an element as revealed the first time it scrolls into view by setting
 * `data-revealed` on the DOM node.
 *
 * The flag lives on the node rather than in React state because the reveal is
 * a one-way visual transition — re-rendering the subtree for it would be
 * wasted work. Reveals immediately when `IntersectionObserver` is missing, and
 * again after a safety timeout, so content is never stranded invisible.
 */
export function useReveal<T extends HTMLElement>({
  threshold = 0.05,
  rootMargin = "0px 0px -6% 0px",
}: UseRevealOptions = {}) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reveal = () => element.setAttribute(REVEALED_ATTRIBUTE, "true");

    if (typeof IntersectionObserver === "undefined") {
      reveal();
      return;
    }

    const safety = window.setTimeout(reveal, SAFETY_TIMEOUT_MS);

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        reveal();
        observer.disconnect();
        window.clearTimeout(safety);
      },
      { threshold, rootMargin },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      window.clearTimeout(safety);
    };
  }, [threshold, rootMargin]);

  return ref;
}
