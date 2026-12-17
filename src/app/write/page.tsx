"use client";

import { useState, useRef, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { trpc } from "@/app/providers";
import { Button } from "@/components/Button";
import { ThemeToggle } from "@/components/Header";
import styles from "./write.module.css";

export const dynamic = "force-dynamic";

function WritePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const prompt = searchParams.get("prompt") ?? "";
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const startTime = useRef(0);
  const createEntry = trpc.entries.create.useMutation();

  useEffect(() => {
    startTime.current = Date.now();
    textareaRef.current?.focus();
  }, []);

  const wordCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  async function handleSave() {
    if (text.trim().length < 10) return;
    const entry = await createEntry.mutateAsync({
      text,
      wordCount,
      lineCount: text.split("\n").length,
      durationMs: Date.now() - startTime.current,
      inputMode: "keyboard",
      prompt: prompt || undefined,
    });
    setSaved(true);
    router.push("/reflection/" + entry.id);
  }

  return (
    <div className={styles.page}>
      <header className={styles.bar}>
        <Button variant="text" href="/home">Close</Button>
        <div className={styles.barRight}>
          <span className={styles.wordCount}>{wordCount} words</span>
          <ThemeToggle />
          <Button
            onClick={handleSave}
            disabled={text.trim().length < 10 || createEntry.isPending || saved}
          >
            {saved || createEntry.isPending ? "Saving…" : "Finish"}
          </Button>
        </div>
      </header>

      <main className={styles.main}>
        {prompt ? (
          <label htmlFor="entry" className={`display ${styles.prompt}`}>{prompt}</label>
        ) : (
          <label htmlFor="entry" className="visually-hidden">Your entry</label>
        )}
        <textarea
          id="entry"
          ref={textareaRef}
          className={styles.textarea}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start anywhere."
          spellCheck={false}
        />
      </main>
    </div>
  );
}

export default function WritePageWrapper() {
  return (
    <Suspense fallback={null}>
      <WritePage />
    </Suspense>
  );
}
