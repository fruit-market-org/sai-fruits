import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { FruitCard } from "@/components/ui/FruitCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FEATURED_FRUITS } from "@/constants/fruits";
import styles from "./FruitPreview.module.css";

/** The six lines shown on the home page, ahead of the full catalogue. */
export function FruitPreview() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <SectionHeading
          eyebrow="What we stock"
          heading="Five lines we are known for, and one we are getting known for."
          body="Apple, mango, anar, santra and grapes carry the shop through the year. The exotic counter is where the newer buyers find us."
          align="split"
          actions={
            <ButtonLink href="/fruits" variant="outline" size="md">
              All eighteen lines
              <ArrowIcon />
            </ButtonLink>
          }
        />

        <ul className={styles.grid}>
          {FEATURED_FRUITS.map((fruit, index) => (
            <Reveal as="li" key={fruit.slug} index={index}>
              <FruitCard
                fruit={fruit}
                variant="compact"
                sizes="(max-width: 640px) 88vw, (max-width: 1024px) 44vw, 30vw"
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
