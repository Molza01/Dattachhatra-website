import type { ReactNode } from "react";
import styles from "./route-content.module.css";

export function RouteContent({ children }: { children: ReactNode }) {
  return <div id="top" className={styles.page}>{children}</div>;
}
