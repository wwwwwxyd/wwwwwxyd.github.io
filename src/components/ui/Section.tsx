import styles from "@/components/ui/section.module.css";

export function Section({
  title,
  children,
  align = "baseline",
}: {
  title: React.ReactNode;
  children: React.ReactNode;
  align?: "baseline" | "center";
}) {
  return (
    <section className={`${styles.section} ${align === "center" ? styles.center : ""}`}>
      <h2 className={styles.title}>{title}</h2>
      <div className={styles.body}>{children}</div>
    </section>
  );
}
