import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/cn";
import styles from "./Brand.module.css";

interface BrandProps {
  /** `deep` inverts the wordmark for the dark footer. */
  tone?: "default" | "deep";
  size?: "sm" | "lg";
  className?: string;
}

/** The roundel plus the stacked wordmark, linking home. */
export function Brand({ tone = "default", size = "sm", className }: BrandProps) {
  return (
    <Link
      href="/"
      className={cn(styles.brand, styles[size], tone === "deep" && styles.deep, className)}
      aria-label={`${SITE.name} — home`}
    >
      <Image
        src="/logos/sai-fruits-mark.webp"
        alt=""
        width={512}
        height={512}
        className={styles.mark}
        priority
      />
      <span className={styles.wordmark}>
        <span className={styles.top}>{SITE.wordmark.top}</span>
        <span className={styles.bottom}>{SITE.wordmark.bottom}</span>
      </span>
    </Link>
  );
}
