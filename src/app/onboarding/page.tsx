"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { trpc } from "@/app/providers";
import { Header } from "@/components/Header";
import { Button } from "@/components/Button";
import styles from "./onboarding.module.css";

const INTERESTS = [
  "Daily life", "Emotions", "Creativity", "Relationships",
  "Work", "Dreams", "Gratitude", "Growth", "Rest", "Ideas",
];

const STYLES = [
  "Stream of consciousness", "Structured", "Short and sharp",
  "Poetic", "Reflective", "Raw and unfiltered",
];

const STEPS = [
  { title: "What do you write about?", hint: "Pick as many as fit. Kansō uses this to read you better.", options: INTERESTS },
  { title: "How do you write?", hint: "Pick what sounds like you.", options: STYLES },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string[][]>([[], []]);
  const upsertProfile = trpc.profile.upsert.useMutation();

  function toggle(item: string) {
    setPicked(function(prev) {
      const next = prev.map((list) => list.slice());
      const list = next[step];
      next[step] = list.includes(item) ? list.filter((i) => i !== item) : [...list, item];
      return next;
    });
  }

  async function finish() {
    await upsertProfile.mutateAsync({
      interests: picked[0],
      styles: picked[1],
      onboarded: true,
    });
    router.push("/home");
  }

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  return (
    <div className="page-frame">
      <Header home="/home" />

      <main className={styles.main}>
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            className={styles.step}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <p className={styles.progress}>Step {step + 1} of {STEPS.length}</p>
            <h1 className={`display ${styles.title}`}>{current.title}</h1>
            <p className={styles.hint}>{current.hint}</p>

            <div className={styles.options}>
              {current.options.map(function(item) {
                const selected = picked[step].includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    className={`${styles.option} ${selected ? styles.selected : ""}`}
                    aria-pressed={selected}
                    onClick={() => toggle(item)}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <div className={styles.actions}>
              {isLast ? (
                <Button size="lg" onClick={finish} disabled={upsertProfile.isPending}>
                  {upsertProfile.isPending ? "Saving…" : "Start using Kansō"}
                </Button>
              ) : (
                <Button size="lg" onClick={() => setStep(step + 1)}>Continue</Button>
              )}
              {step > 0 && (
                <Button variant="text" onClick={() => setStep(step - 1)}>Back</Button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
