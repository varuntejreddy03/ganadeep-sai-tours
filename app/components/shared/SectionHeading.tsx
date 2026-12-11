import { cn } from "../../lib/utils";
import { Reveal } from "./Reveal";

export function SectionHeading({
  title,
  align = "left",
  dark = false,
  children,
}: {
  title: string;
  align?: "left" | "center";
  dark?: boolean;
  /** Sits to the right of the heading, for a "see all" link. */
  children?: React.ReactNode;
}) {
  return (
    <Reveal
      className={cn(
        "mb-10 flex flex-wrap items-end gap-4 md:mb-14",
        align === "center" ? "justify-center text-center" : "justify-between text-left",
      )}
    >
      <h2 className={cn("text-30 font-bold md:text-44", dark ? "text-white" : "text-navy-800")}>
        {title}
      </h2>
      {children}
    </Reveal>
  );
}
