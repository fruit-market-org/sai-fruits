import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { GALLERY_ITEMS } from "@/constants/gallery";
import { cn } from "@/lib/cn";
import styles from "./GalleryGrid.module.css";

/**
 * The gallery masonry. `wide` items take two columns and `tall` items take two
 * rows, so the grid never settles into a plain table of squares.
 */
export function GalleryGrid() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <ul className={styles.grid}>
          {GALLERY_ITEMS.map((item, index) => (
            <Reveal
              as="li"
              key={item.image.src}
              index={index}
              className={cn(styles.item, item.span && styles[item.span])}
            >
              <figure className={styles.figure}>
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes="(max-width: 640px) 92vw, (max-width: 1080px) 46vw, 32vw"
                  className={styles.image}
                  priority={index < 2}
                />
                <figcaption className={styles.caption}>{item.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
