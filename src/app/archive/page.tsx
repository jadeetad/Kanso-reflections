"use client";

import Link from "next/link";
import { useState } from "react";
import { trpc } from "@/app/providers";
import { Header } from "@/components/Header";
import { Button } from "@/components/Button";
import styles from "./archive.module.css";

type Entry = { id: string; text: string; wordCount: number | null; createdAt: Date | string | null };

function groupByMonth<T extends Entry>(entries: T[]) {
  const groups: { month: string; items: T[] }[] = [];
  for (const entry of entries) {
    const month = new Date(entry.createdAt!).toLocaleDateString("en-GB", {
      month: "long", year: "numeric",
    });
    const last = groups[groups.length - 1];
    if (last && last.month === month) last.items.push(entry);
    else groups.push({ month, items: [entry] });
  }
  return groups;
}

export default function LibraryPage() {
  const [search, setSearch] = useState("");
  const { data: entries, isLoading } = trpc.entries.list.useQuery();

  const query = search.trim().toLowerCase();
  const matches = (entries ?? []).filter(function(e) {
    return e.text.toLowerCase().includes(query);
  });
  const groups = groupByMonth(matches);
  const hasEntries = (entries?.length ?? 0) > 0;

  return (
    <div className="page-frame">
      <Header>
        <Button variant="text" href="/write">New entry</Button>
      </Header>

      <main className={styles.main}>
        <h1 className={`display ${styles.title}`}>Your writing</h1>
        {entries && (
          <p className={styles.count}>
            {entries.length} {entries.length === 1 ? "entry" : "entries"}
          </p>
        )}

        {hasEntries && (
          <input
            className={styles.search}
            type="search"
            placeholder="Search your writing"
            aria-label="Search your writing"
            value={search}
            onChange={function(e) { setSearch(e.target.value); }}
          />
        )}

        {isLoading && <p className={styles.empty}>Loading your entries…</p>}

        {!isLoading && !hasEntries && (
          <div className={styles.emptyBlock}>
            <p className={styles.empty}>Nothing here yet. Your entries will be kept here.</p>
            <Button size="lg" href="/write">Write your first entry</Button>
          </div>
        )}

        {hasEntries && matches.length === 0 && (
          <p className={styles.empty}>No entries contain that. Try a single word.</p>
        )}

        {groups.map(function(group) {
          return (
            <section key={group.month} className={styles.group}>
              <h2 className={styles.month}>{group.month}</h2>
              <ul className={styles.list}>
                {group.items.map(function(entry) {
                  return (
                    <li key={entry.id}>
                      <Link className={styles.row} href={"/reflection/" + entry.id}>
                        <span className={styles.day}>{new Date(entry.createdAt!).getDate()}</span>
                        <span className={styles.text}>{entry.text}</span>
                        <span className={styles.words}>{entry.wordCount} words</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </main>
    </div>
  );
}
