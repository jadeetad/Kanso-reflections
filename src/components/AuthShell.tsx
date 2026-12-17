"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import styles from "./AuthShell.module.css";

/**
 * Split layout for the landing, sign-in and sign-up pages.
 * Slowly drifting ink fills the whole screen; the left half shows it
 * clearly, the right half is a frosted glass pane holding the content.
 */
export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <div className={styles.ink} aria-hidden="true">
        <span className={`${styles.blob} ${styles.blobA}`} />
        <span className={`${styles.blob} ${styles.blobB}`} />
        <span className={`${styles.blob} ${styles.blobC}`} />
        <span className={`${styles.blob} ${styles.blobD}`} />
        <span className={`${styles.blob} ${styles.blobE}`} />
      </div>

      <aside className={styles.panel}>
        <Link href="/" className={styles.wordmark}>kansō</Link>
        <p className={styles.tagline}>Interactive notes.</p>
      </aside>

      <main className={styles.content}>
        <motion.div
          className={styles.inner}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
