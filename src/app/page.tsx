import { AuthShell } from "@/components/AuthShell";
import { Button } from "@/components/Button";
import styles from "./page.module.css";

export default function LandingPage() {
  return (
    <AuthShell>
      <h1 className={styles.title}>Welcome to Kansō</h1>
      <p className={styles.sub}>Sign in, or create an account to start writing.</p>
      <div className={styles.actions}>
        <Button size="lg" block href="/sign-in">Sign in</Button>
        <Button variant="secondary" size="lg" block href="/sign-up">Create an account</Button>
      </div>
    </AuthShell>
  );
}
