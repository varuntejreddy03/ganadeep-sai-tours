import { useInView, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { useEffect, useRef, useState } from "react";
import { howItWorks } from "../../data/site";
import { cn } from "../../lib/utils";
import { SectionHeading } from "../shared/SectionHeading";

const SECONDS = 1.6;
// How far along the stop-1 to stop-3 track each stop sits.
const stops = ["0%", "50%", "100%"];

function CarTopView({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 22" className={className} aria-hidden="true">
      <rect x="1" y="2" width="38" height="18" rx="7" className="fill-gold-500 stroke-navy-950" strokeWidth="1.5" />
      <rect x="23" y="5" width="7" height="12" rx="2" className="fill-navy-800" />
      <rect x="9" y="5" width="5" height="12" rx="2" className="fill-navy-800" />
    </svg>
  );
}

/** A road behind the three steps; a car drives stop to stop once, as it scrolls into view. */
export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const [waiting, setWaiting] = useState(false);
  const inView = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const reduced = useReducedMotion();

  // Prerendered HTML shows the finished road; only reset it if it is still off screen.
  useEffect(() => {
    if (ref.current && ref.current.getBoundingClientRect().top > window.innerHeight) setWaiting(true);
  }, []);

  const hidden = waiting && !inView && !reduced;
  const drive = waiting && inView && !reduced;
  const delay = (index: number) => (drive ? (index / 2) * SECONDS : 0);
  const move = { duration: drive ? SECONDS : 0, ease: "linear" } as const;

  /** down: the phone layout, where the road runs top to bottom. */
  const road = (down: boolean) => {
    const side = down ? "top" : "left";
    return (
      <div aria-hidden="true" className={down ? "md:hidden" : "max-md:hidden"}>
        <m.div
          className={cn(
            "absolute flex items-center justify-center rounded-full bg-navy-800",
            down ? "inset-y-0 left-8 w-3" : "inset-x-0 top-8 h-3",
          )}
          initial={false}
          animate={{ clipPath: hidden ? (down ? "inset(0 0 100% 0)" : "inset(0 100% 0 0)") : "inset(0 0% 0% 0)" }}
          transition={move}
        >
          <span className={down ? "h-full w-0.5 road-line-down" : "h-0.5 w-full road-line"} />
        </m.div>
        {/* The track runs from the first stop to the third. */}
        <div
          className={cn(
            "absolute",
            down ? "top-2 bottom-[calc(33.333%-0.5rem)] left-[2.375rem] w-0" : "top-[2.375rem] right-[calc(33.333%-0.5rem)] left-2 h-0",
          )}
        >
          {howItWorks.map((item, index) => (
            <span
              key={item.step}
              style={{ [side]: stops[index] }}
              className="absolute flex size-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold-500"
            >
              <span
                style={{ transitionDelay: `${delay(index)}s` }}
                className={cn("size-2 rounded-full bg-navy-800 transition duration-200", !hidden && "scale-0")}
              />
            </span>
          ))}
          <m.span
            key={drive ? "drive" : "park"}
            className={cn("absolute -translate-x-1/2 -translate-y-1/2", down ? "-ml-6" : "-mt-5")}
            initial={drive ? { [side]: "0%" } : false}
            animate={{ [side]: hidden ? "0%" : "100%" }}
            transition={move}
          >
            <CarTopView className={cn("h-5 w-9", down && "rotate-90")} />
          </m.span>
        </div>
      </div>
    );
  };

  return (
    <section className="bg-cream py-18 md:py-28">
      <div className="wrap">
        <SectionHeading title="How booking works" />
        <div ref={ref} className="relative pl-16 md:pt-16 md:pl-0">
          {road(false)}
          {road(true)}
          <ol className="grid auto-rows-fr md:grid-cols-3">
            {howItWorks.map((item, index) => (
              <li key={item.step} className="pb-6 md:pr-10 md:pb-0">
                <m.div
                  initial={false}
                  animate={{ opacity: hidden ? 0 : 1 }}
                  transition={{ duration: hidden ? 0 : 0.2, delay: delay(index) }}
                >
                  <span className="font-mono text-sm font-semibold text-gold-700">{item.step}</span>
                  <h3 className="mt-1 text-22 font-bold">{item.title}</h3>
                  <p className="mt-2 text-base text-muted-foreground">{item.text}</p>
                </m.div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
