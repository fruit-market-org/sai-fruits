import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";
import styles from "./SectionHeading.module.css";

interface SectionHeadingProps {
  eyebrow?: string;
  heading: string;
  body?: string;
  /** `center` for full-width bands, `split` to push supporting copy to the right. */
  align?: "start" | "center" | "split";
  /** Inverts the palette for use on the deep-green bands. */
  tone?: "default" | "deep";
  /** Buttons or links pinned to the end of the row. */
  actions?: ReactNode;
  as?: "h1" | "h2" | "h3";
  className?: string;
}

/** The shared section opener: eyebrow, heading, supporting line. */
export function SectionHeading({
  eyebrow,
  heading,
  body,
  align = "start",
  tone = "default",
  actions,
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        styles.wrap,
        styles[align],
        tone === "deep" && styles.deep,
        className,
      )}
    >
      <div className={styles.lead}>
        {eyebrow ? (
          <p className={styles.eyebrow}>
            <span className={styles.leaf} aria-hidden="true" />
            {eyebrow}
          </p>
        ) : null}
        <Tag className={styles.heading}>{heading}</Tag>
      </div>

      {body || actions ? (
        <div className={styles.support}>
          {body ? <p className={styles.body}>{body}</p> : null}
          {actions ? <div className={styles.actions}>{actions}</div> : null}
        </div>
      ) : null}
    </Reveal>
  );
}
