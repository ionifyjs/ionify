import type { ReactNode } from "react";
import styles from "./Card.module.css";
import { cn } from "./cn";
export function Card({ title, children, tone }: { title: string; children?: ReactNode; tone: string }) {
  return (
    <section className={cn(styles.card, "p-3 bg-white", tone)}>
      <h3 className="text-sm font-semibold text-slate-800">{title}</h3>
      {children}
    </section>
  );
}
