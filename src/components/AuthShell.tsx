"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";
import styles from "./AuthShell.module.css";

/**
 * Split layout for the landing, sign-in and sign-up pages:
 * the wordmark on the left, the content on the right,
 * divided by a single thin line on a plain page.
 */
export function AuthShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.shell}>
      <aside className={styles.panel}>
        <Link href="/" className={styles.wordmark}>kansō</Link>
      </aside>

      <main className={styles.content}>
        <motion.div
          className={styles.inner}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
