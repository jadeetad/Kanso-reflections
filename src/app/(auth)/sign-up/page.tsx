"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { signUp } from "@/lib/auth-client";
import { Header } from "@/components/Header";
import { Button } from "@/components/Button";
import styles from "../auth.module.css";

export default function SignUpPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const result = await signUp.email({ name, email, password });
      if (result.error) {
        setError(result.error.message ?? "Couldn't create the account. Check your details and try again.");
        setLoading(false);
        return;
      }
      router.push("/onboarding");
    } catch {
      setError("Couldn't reach Kansō. Check your connection and try again.");
      setLoading(false);
    }
  }

  return (
    <div className="page-frame">
      <Header home="/" showThemeToggle={false}>
        <Button variant="text" href="/sign-in">Sign in</Button>
      </Header>

      <main className={styles.main}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <h1 className={`display ${styles.title}`}>Create your account.</h1>

          {error && <p className={styles.error} role="alert">{error}</p>}

          <div className={styles.field}>
            <label className={styles.label} htmlFor="name">Name</label>
            <input
              id="name"
              className={styles.input}
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="email">Email</label>
            <input
              id="email"
              className={styles.input}
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="password">Password</label>
            <input
              id="password"
              className={styles.input}
              type="password"
              autoComplete="new-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <Button type="submit" size="lg" block className={styles.submit} disabled={loading}>
            {loading ? "Creating account…" : "Create account"}
          </Button>
        </form>
      </main>
    </div>
  );
}
