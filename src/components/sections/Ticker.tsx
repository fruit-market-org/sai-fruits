import { TICKER_WORDS } from "@/constants/home";
import styles from "./Ticker.module.css";

/**
 * The scrolling band of fruit names under the hero.
 *
 * The list is rendered twice so the track can translate by exactly half its
 * width and loop without a visible seam. The duplicate is hidden from
 * assistive tech.
 */
export function Ticker() {
  return (
    <div className={styles.band}>
      <div className={styles.track}>
        <ul className={styles.list}>
          {TICKER_WORDS.map((word) => (
            <li key={word} className={styles.item}>
              {word}
            </li>
          ))}
        </ul>
        <ul className={styles.list} aria-hidden="true">
          {TICKER_WORDS.map((word) => (
            <li key={word} className={styles.item}>
              {word}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
