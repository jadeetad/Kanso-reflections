"use client";

import { use, useState } from "react";
import ReactMarkdown from "react-markdown";
import { trpc } from "@/app/providers";
import { Header } from "@/components/Header";
import { Button } from "@/components/Button";
import { quotedPhrases, highlightPhrases } from "@/lib/highlight";
import styles from "./reflection.module.css";

export default function ReflectionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [responded, setResponded] = useState(false);
  const [streaming, setStreaming] = useState(false);
  const [streamedText, setStreamedText] = useState("");
  const [editText, setEditText] = useState<string | null>(null);

  const { data: entries } = trpc.entries.list.useQuery();
  const currentEntry = entries?.find((e) => e.id === id);
  const { data: reflections, refetch } = trpc.reflections.getByEntry.useQuery(
    { entryId: id },
    { enabled: !!id }
  );

  const utils = trpc.useUtils();
  const respondToReflection = trpc.reflections.respond.useMutation();
  const updateEntry = trpc.entries.update.useMutation();

  const reflection = reflections?.[0];
  const displayText = streamedText || reflection?.text || "";
  const busy = streaming || updateEntry.isPending;

  async function handleReflect() {
    const textToUse = editText !== null ? editText : currentEntry?.text;
    if (!textToUse) return;

    if (editText !== null && editText !== currentEntry?.text) {
      if (editText.trim().length === 0) return;
      await updateEntry.mutateAsync({
        id,
        text: editText,
        wordCount: editText.trim().split(/\s+/).length,
        lineCount: editText.split("\n").length,
      });
      await utils.entries.list.invalidate();
    }
    setEditText(null);
    setResponded(false);

    setStreaming(true);
    setStreamedText("");
    try {
      const res = await fetch("/api/reflect", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ entryId: id, entryText: textToUse }),
      });
      if (!res.ok) {
        const text = await res.text();
        setStreamedText(text === "Rate limit exceeded"
          ? "You've used today's readings. You can ask for another tomorrow."
          : "The reading didn't come through. Try again in a moment.");
        setStreaming(false);
        return;
      }
      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      if (!reader) return;
      let fullText = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        fullText += decoder.decode(value, { stream: true });
      }
      setStreamedText(fullText);
      await refetch();
    } catch (e) {
      console.error(e);
      setStreamedText("The reading didn't come through. Try again in a moment.");
    } finally {
      setStreaming(false);
    }
  }

  async function handleRespond(response: "resonates" | "missed") {
    if (!reflection) return;
    await respondToReflection.mutateAsync({ id: reflection.id, response });
    setResponded(true);
  }

  const phrases = displayText ? quotedPhrases(displayText) : [];
  const answered = responded || reflection?.reviewed;

  return (
    <div className="page-frame">
      <Header>
        <Button variant="text" href="/archive">Your writing</Button>
      </Header>

      <main className={styles.main}>
        <article className={styles.entry}>
          {currentEntry && (
            <>
              <div className={styles.meta}>
                <span>
                  {new Date(currentEntry.createdAt!).toLocaleDateString("en-GB", {
                    day: "numeric", month: "long", year: "numeric",
                  })}
                </span>
                <span>{currentEntry.wordCount} words</span>
              </div>

              {editText !== null ? (
                <>
                  <label htmlFor="edit-entry" className="visually-hidden">Edit your entry</label>
                  <textarea
                    id="edit-entry"
                    className={styles.editor}
                    value={editText}
                    onChange={function(e) { setEditText(e.target.value); }}
                    autoFocus
                  />
                  <div className={styles.editActions}>
                    <Button onClick={handleReflect} disabled={busy}>
                      {updateEntry.isPending ? "Saving…" : "Save and read again"}
                    </Button>
                    <Button variant="text" onClick={() => setEditText(null)}>Cancel</Button>
                  </div>
                </>
              ) : (
                <>
                  <p className={styles.entryText}>
                    {highlightPhrases(currentEntry.text, phrases)}
                  </p>
                  <Button variant="text" onClick={() => setEditText(currentEntry.text)} disabled={busy}>
                    Edit entry
                  </Button>
                </>
              )}
            </>
          )}
        </article>

        <section className={styles.reading} aria-live="polite">
          <h1 className={`display ${styles.title}`}>A close reading</h1>

          {streaming && (
            <p className={styles.status}>Reading closely…</p>
          )}

          {!streaming && !displayText && (
            <div className={styles.emptyReading}>
              <p className={styles.status}>Kansō hasn&apos;t read this entry yet.</p>
              <Button size="lg" onClick={handleReflect} disabled={busy || !currentEntry}>
                Read this entry
              </Button>
            </div>
          )}

          {!streaming && displayText && (
            <>
              <div className={styles.sections}>
                <ReactMarkdown
                  components={{
                    strong: function({ children }) {
                      return <span className={styles.sectionHeading}>{children}</span>;
                    },
                    p: function({ children }) {
                      return <p className={styles.sectionBody}>{children}</p>;
                    },
                  }}
                >
                  {displayText}
                </ReactMarkdown>
              </div>

              <div className={styles.footer}>
                {reflection && !answered && (
                  <>
                    <span className={styles.question}>Did this reading land?</span>
                    <Button variant="secondary" onClick={() => handleRespond("resonates")}>Yes</Button>
                    <Button variant="secondary" onClick={() => handleRespond("missed")}>Not quite</Button>
                  </>
                )}
                {reflection && answered && (
                  <span className={styles.question}>Thanks. That helps the next reading.</span>
                )}
                <Button variant="text" className={styles.again} onClick={handleReflect} disabled={busy}>
                  Read it again
                </Button>
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  );
}
