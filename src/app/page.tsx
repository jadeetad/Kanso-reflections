"use client";

import { motion } from "framer-motion";
import { Header } from "@/components/Header";
import { Button } from "@/components/Button";
import styles from "./page.module.css";

export default function LandingPage() {
  return (
    <div className="page-frame">
      <Header home="/" showThemeToggle={false} />

      <motion.main
        className={styles.main}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.2, 0, 0, 1] }}
      >
        <h1 className={`display ${styles.title}`}>Interactive notes.</h1>
        <p className={styles.lede}>
          Write freely. Kansō reads what you wrote and reflects back what it
          notices: the patterns, the tensions, the things left unsaid.
        </p>
        <div className={styles.actions}>
          <Button size="lg" href="/sign-up">Create an account</Button>
          <Button variant="secondary" size="lg" href="/sign-in">Sign in</Button>
        </div>
      </motion.main>
    </div>
  );
}
