/** Centred section title with gold rules either side, for the dark home sections. */
export function GoldHeading({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="text-center">
      <h2 className="flex items-center justify-center gap-4 text-40 text-gold-300 before:h-px before:w-8 before:shrink-0 before:bg-gold-500 after:h-px after:w-8 after:shrink-0 after:bg-gold-500 md:text-56 md:before:w-24 md:after:w-24">
        {title}
      </h2>
      {sub ? <p className="mx-auto mt-3 max-w-2xl text-base text-white/85 md:text-lg">{sub}</p> : null}
    </div>
  );
}
