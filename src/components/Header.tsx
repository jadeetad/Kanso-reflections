"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useTheme } from "@/lib/theme";
import { IconButton } from "./Button";
import styles from "./Header.module.css";

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <IconButton
      icon="contrast"
      label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
      onClick={toggle}
    />
  );
}

/**
 * The header every page uses: the wordmark on the left (linking to `home`),
 * then `children` and the theme toggle on the right. No bar, no border.
 */
export function Header({
  home = "/home",
  children,
  showThemeToggle = true,
}: {
  home?: string;
  children?: ReactNode;
  showThemeToggle?: boolean;
}) {
  return (
    <header className={styles.header}>
      <Link href={home} className={styles.wordmark}>
        kansō
      </Link>
      <nav className={styles.nav}>
        {children}
        {showThemeToggle && <ThemeToggle />}
      </nav>
    </header>
  );
}
