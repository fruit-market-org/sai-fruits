import Image from "next/image";
import { ArrowIcon, ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GALLERY_STRIP } from "@/constants/home";
import styles from "./GalleryStrip.module.css";

/** The four-photo teaser that points at the gallery page. */
export function GalleryStrip() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <SectionHeading
          eyebrow={GALLERY_STRIP.eyebrow}
          heading={GALLERY_STRIP.heading}
          align="split"
          actions={
            <ButtonLink href="/gallery" variant="outline" size="md">
              {GALLERY_STRIP.cta}
              <ArrowIcon />
            </ButtonLink>
          }
        />

        <ul className={styles.strip}>
          {GALLERY_STRIP.images.map((image, index) => (
            <Reveal as="li" key={image.src} index={index} className={styles.item}>
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 700px) 46vw, 24vw"
                className={styles.image}
              />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
