"use client";

import type { CSSProperties, ElementType, ReactNode } from "react";
import { useReveal } from "@/hooks/useReveal";
import { cn } from "@/lib/cn";
import styles from "./Reveal.module.css";

/** Stagger step between siblings. */
const STAGGER_MS = 80;
/** The stagger resets after this many siblings so later rows do not lag. */
const STAGGER_CYCLE = 6;

interface RevealProps {
  children: ReactNode;
  /** Position within its group — drives the stagger delay. */
  index?: number;
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
}

/** Fades and lifts its child into place the first time it enters the viewport. */
export function Reveal({
  children,
  index = 0,
  as: Tag = "div",
  className,
  style,
}: RevealProps) {
  const ref = useReveal<HTMLElement>();
  const delay = (index % STAGGER_CYCLE) * STAGGER_MS;

  return (
    <Tag
      ref={ref}
      className={cn(styles.reveal, className)}
      style={{ ...style, "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
