import { NavigationLink } from "./navigation-link";
import { ArrowUp } from "lucide-react";

import styles from "../sections/commercial.module.css";

import { footerNavigation } from "@/data/site-routes";

export function SiteFooter() {
  return <footer className={styles.footer}>
    <div className={styles.footerInner}>
      <div>
        <p className={styles.wordmark}><span>Dattachhatra</span><span>Commercial Tower</span></p>
        <p className={styles.positioning}>Rooted in Heritage. Rising with Ambition.</p>
      </div>
      <nav aria-label="Footer" className={styles.footerNav}>
        {footerNavigation.map(({ text, href }) => <NavigationLink key={href} href={href}>{text}</NavigationLink>)}
      </nav>
      <div className={styles.footerEnd}>
        <p>Private presentation prototype. Architectural visualizations, conceptual configurations and generated imagery are illustrative and subject to verification.</p>
        <a href="#top" data-back-to-top className={styles.cta}>Back to Top <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </div>
  </footer>;
}
