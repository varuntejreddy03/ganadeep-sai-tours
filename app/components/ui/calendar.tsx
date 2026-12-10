import * as React from "react";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from "lucide-react";
import { DayPicker, type ChevronProps } from "react-day-picker";

import { cn } from "../../lib/utils";
import { buttonVariants } from "./button";

function CalendarChevron({ className, orientation, size, style, disabled }: ChevronProps) {
  const Icon =
    orientation === "right"
      ? ChevronRight
      : orientation === "up"
        ? ChevronUp
        : orientation === "down"
          ? ChevronDown
          : ChevronLeft;
  return (
    <Icon
      className={cn("size-4", className)}
      size={size}
      style={style}
      aria-disabled={disabled}
    />
  );
}

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  ...props
}: React.ComponentProps<typeof DayPicker>) {
  return (
    <DayPicker
      mode="single"
      showOutsideDays={showOutsideDays}
      className={cn("p-3", className)}
      classNames={{
        // In react-day-picker v10 the default Nav renders as a sibling of the
        // Month, so the months wrapper is the positioned ancestor for the
        // absolutely-positioned nav buttons.
        months: "relative flex flex-col sm:flex-row gap-2",
        month: "flex flex-col gap-4",
        month_caption:
          "flex justify-center pt-1 relative items-center w-full",
        caption_label: "text-sm font-medium text-navy-800",
        nav: "flex items-center gap-1",
        button_previous: cn(
          buttonVariants({ variant: "outline" }),
          "size-7 bg-transparent p-0 opacity-50 hover:opacity-100 absolute left-1 top-1",
        ),
        button_next: cn(
          buttonVariants({ variant: "outline" }),
          "size-7 bg-transparent p-0 opacity-50 hover:opacity-100 absolute right-1 top-1",
        ),
        month_grid: "w-full border-collapse",
        weekdays: "flex",
        weekday:
          "text-muted-foreground rounded-md flex-1 font-normal text-[0.8rem]",
        week: "flex w-full mt-2",
        // v10 applies the modifier classNames (selected/today/outside/...)
        // and aria-selected to the day cell (td). `selected` carries the base
        // selected look; modifiers that can co-occur with it (today, outside)
        // restate the selected look with aria-selected: variants, which
        // deterministically beat base utilities.
        day: "relative p-0 text-center text-sm focus-within:relative focus-within:z-20",
        day_button:
          "size-8 p-0 font-normal rounded-md aria-selected:opacity-100 hover:bg-gold-100 hover:text-navy-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        range_start:
          "day-range-start aria-selected:bg-primary aria-selected:text-primary-foreground",
        range_end:
          "day-range-end aria-selected:bg-primary aria-selected:text-primary-foreground",
        selected:
          "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
        today:
          "bg-gold-100 font-semibold text-navy-800 ring-1 ring-gold-500 aria-selected:bg-primary aria-selected:text-primary-foreground",
        outside:
          "day-outside text-muted-foreground opacity-50 aria-selected:bg-primary aria-selected:text-primary-foreground aria-selected:opacity-100",
        disabled: "text-muted-foreground opacity-50",
        range_middle:
          "aria-selected:bg-gold-100 aria-selected:text-navy-800",
        hidden: "invisible",
        ...classNames,
      }}
      components={{
        Chevron: CalendarChevron,
      }}
      {...props}
    />
  );
}

export { Calendar };
