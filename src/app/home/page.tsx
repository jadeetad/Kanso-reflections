"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { trpc } from "@/app/providers";
import { signOut } from "@/lib/auth-client";
import { WRITING_PROMPTS } from "@/lib/prompts";
import { Header } from "@/components/Header";
import { Button } from "@/components/Button";
import styles from "./home.module.css";

const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export default function HomePage() {
  const router = useRouter();
  const { data: entries } = trpc.entries.list.useQuery();
  const [promptIndex, setPromptIndex] = useState(0);
  const [now] = useState(() => Date.now());

  const prompt = WRITING_PROMPTS[promptIndex % WRITING_PROMPTS.length];
  const recentEntries = (entries ?? []).filter(function(e) {
    return e.createdAt && new Date(e.createdAt).getTime() >= now - WEEK_MS;
  });

  const today = new Date(now).toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "long",
  });

  async function handleSignOut() {
    await signOut();
    router.push("/");
  }

  return (
    <div className="page-frame">
      <Header>
        <Button variant="text" href="/archive">Your writing</Button>
        <Button variant="text" onClick={handleSignOut}>Sign out</Button>
      </Header>

      <main className={styles.main}>
        <p className={styles.date} suppressHydrationWarning>{today}</p>
        <h1 className={`display ${styles.prompt}`} aria-live="polite">{prompt}</h1>
        <div className={styles.actions}>
          <Button size="lg" href={"/write?prompt=" + encodeURIComponent(prompt)}>
            Start writing
          </Button>
          <Button variant="text" onClick={() => setPromptIndex(promptIndex + 1)}>
            Another question
          </Button>
        </div>

        <section className={styles.recent} aria-labelledby="this-week">
          <div className={styles.recentHead}>
            <h2 id="this-week" className={styles.recentTitle}>This week</h2>
            <Button variant="text" href="/archive">All writing</Button>
          </div>

          {entries && recentEntries.length === 0 && (
            <p className={styles.empty}>Nothing this week yet. What you write will show up here.</p>
          )}

          <ul className={styles.list}>
            {recentEntries.map(function(entry) {
              return (
                <li key={entry.id}>
                  <Link className={styles.row} href={"/reflection/" + entry.id}>
                    <span className={styles.rowDate}>
                      {new Date(entry.createdAt!).toLocaleDateString("en-GB", {
                        day: "numeric", month: "short",
                      })}
                    </span>
                    <span className={styles.rowText}>{entry.text}</span>
                    <span className={styles.rowWords}>{entry.wordCount} words</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      </main>
    </div>
  );
}
