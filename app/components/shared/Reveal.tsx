import { useInView } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";

/**
 * Fades content up once as it scrolls into view. The prerendered HTML is
 * visible; only blocks still below the fold get hidden, after JS loads.
 */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [below, setBelow] = useState(false);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });

  useEffect(() => {
    if (ref.current && ref.current.getBoundingClientRect().top > window.innerHeight) setBelow(true);
  }, []);

  const hidden = below && !inView;

  return (
    <m.div
      ref={ref}
      initial={false}
      animate={{ opacity: hidden ? 0 : 1, y: hidden ? 24 : 0 }}
      transition={hidden ? { duration: 0 } : { duration: 0.5, ease: "easeOut", delay: delay / 1000 }}
      className={className}
    >
      {children}
    </m.div>
  );
}
