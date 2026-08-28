"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Brand } from "@/components/layout/Brand";
import { ExternalButtonLink, WhatsAppIcon } from "@/components/ui/Button";
import { NAV_ITEMS } from "@/constants/navigation";
import { SITE } from "@/constants/site";
import { cn } from "@/lib/cn";
import { WHATSAPP_LINK } from "@/lib/whatsapp";
import styles from "./Header.module.css";

/** Sticky site header: brand, primary navigation and the WhatsApp call to action. */
export function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [menuPathname, setMenuPathname] = useState(pathname);

  // Close the drawer whenever navigation happens. Adjusting state during
  // render rather than in an effect avoids a flash of the open drawer on the
  // new page — see react.dev/reference/react/useState#storing-information-from-previous-renders
  if (menuPathname !== pathname) {
    setMenuPathname(pathname);
    setIsMenuOpen(false);
  }

  // Lock body scroll while the drawer is open.
  useEffect(() => {
    if (!isMenuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isMenuOpen]);

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <div className={cn("container", styles.inner)}>
          <Brand />

          <nav className={styles.nav} aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={styles.link}
                aria-current={pathname === item.href ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.cta}>
            <ExternalButtonLink href={WHATSAPP_LINK} variant="whatsapp" size="sm">
              <WhatsAppIcon />
              WhatsApp us
            </ExternalButtonLink>
          </div>

          <button
            type="button"
            className={styles.toggle}
            aria-expanded={isMenuOpen}
            aria-controls="primary-menu"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsMenuOpen((open) => !open)}
            data-open={isMenuOpen || undefined}
          >
            <span className={styles.bars} aria-hidden="true" />
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <div className={styles.drawer} id="primary-menu">
          <nav aria-label="Primary mobile">
            <ul className={styles.drawerList}>
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={styles.drawerLink}
                    aria-current={pathname === item.href ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.drawerFoot}>
            <ExternalButtonLink href={WHATSAPP_LINK} variant="whatsapp" size="lg">
              <WhatsAppIcon />
              {SITE.whatsappDisplay}
            </ExternalButtonLink>
            <p className={styles.drawerNote}>{SITE.marketHoursShort}</p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
