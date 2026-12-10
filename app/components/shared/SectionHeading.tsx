import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  const reduceMotion = useReducedMotion();
  const centered = align === "center";

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "mb-8 md:mb-12",
        centered ? "text-center" : "text-left",
      )}
    >
      <p
        className={cn(
          "text-xs font-semibold tracking-[0.2em] uppercase",
          dark ? "text-gold-300" : "text-gold-600",
        )}
      >
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-2 font-display text-3xl leading-tight font-bold text-balance md:text-4xl",
          dark ? "text-white" : "text-navy-800",
        )}
      >
        {title}
      </h2>
      <span
        aria-hidden="true"
        className={cn(
          "mt-4 block h-1 w-16 rounded-full bg-gold-500",
          centered && "mx-auto",
        )}
      />
      {description ? (
        <p
          className={cn(
            "mt-4 max-w-2xl text-base leading-relaxed",
            centered && "mx-auto",
            dark ? "text-white/75" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
