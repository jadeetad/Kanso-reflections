import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import styles from "./Button.module.css";

/**
 * primary   – solid accent: the one action that matters on a screen
 * secondary – outlined: an equal alternative (e.g. Yes / Not quite)
 * text      – quiet text: navigation and minor actions
 */
type Variant = "primary" | "secondary" | "text";
type Size = "md" | "lg";

type ButtonProps = {
  variant?: Variant;
  size?: Size;
  block?: boolean;
  href?: string;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

function classes(...names: (string | false | undefined)[]) {
  return names.filter(Boolean).join(" ");
}

export function Button({
  variant = "primary",
  size = "md",
  block,
  href,
  className,
  children,
  type = "button",
  ...rest
}: ButtonProps) {
  const cls = classes(
    styles.button,
    styles[variant],
    variant !== "text" && styles[size],
    block && styles.block,
    className
  );

  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={cls} {...rest}>
      {children}
    </button>
  );
}

export function IconButton({
  icon,
  label,
  className,
  ...rest
}: {
  icon: IconName;
  label: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">) {
  return (
    <button
      type="button"
      className={classes(styles.iconButton, className)}
      aria-label={label}
      title={label}
      {...rest}
    >
      <Icon name={icon} />
    </button>
  );
}
