import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, Clock, MapPin, MessageCircle, Minus, Plus } from "lucide-react";
import * as m from "motion/react-m";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { packages } from "../../data/packages";
import { setMinToday, travelDate } from "../../lib/date";
import { useT } from "../../lib/i18n";
import { cn } from "../../lib/utils";
import { buildWhatsAppLink } from "../../lib/whatsapp";
import { Button } from "../ui/button";

const tripTypes = [
  { value: "local", label: "Local" },
  { value: "outstation", label: "Outstation" },
  { value: "airport", label: "Airport" },
  { value: "tour", label: "Tour" },
] as const;

const enquirySchema = z.object({
  tripType: z.enum(["local", "outstation", "airport", "tour"]),
  pickup: z.string().trim().min(1, "Enter a pickup location"),
  drop: z.string().trim().min(1, "Tell us where you are going"),
  date: travelDate,
  time: z.string().min(1, "Choose a pickup time"),
  passengers: z.number().int().min(1).max(20),
});

type EnquiryValues = z.infer<typeof enquirySchema>;

const field =
  "h-12 w-full rounded-btn border border-input bg-white px-3 text-base text-ink placeholder:text-muted-foreground focus-visible:border-gold-500 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:outline-none aria-invalid:border-destructive";

const showDate = (value: string) =>
  new Date(`${value}T00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
const showTime = (value: string) =>
  new Date(`2000-01-01T${value}`)
    .toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });

const tripNames = { local: "a Local", outstation: "an Outstation", airport: "an Airport" };

function enquiryMessage(values: EnquiryValues) {
  const trip =
    values.tripType === "tour"
      ? `the ${values.drop} tour from ${values.pickup}`
      : `${tripNames[values.tripType]} trip from ${values.pickup} to ${values.drop}`;
  const people = values.passengers === 1 ? "1 person" : `${values.passengers} people`;
  return `Hi, I need ${trip} on ${showDate(values.date)} at ${showTime(values.time)} for ${people}. Please share the fare.`;
}

function Label({ htmlFor, children }: { htmlFor: string; children: string }) {
  const t = useT();
  return (
    <label htmlFor={htmlFor} className="mb-1 block text-sm font-medium text-navy-800">
      {t(children)}
    </label>
  );
}

function FieldError({ message }: { message?: string }) {
  const t = useT();
  if (!message) return null;
  return (
    <p role="alert" className="mt-1 text-sm text-destructive">
      {t(message)}
    </p>
  );
}

export function QuickEnquiry() {
  const t = useT();
  const {
    control,
    register,
    handleSubmit,
    watch,
    resetField,
    formState: { errors },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { tripType: "local", pickup: "", drop: "", date: "", time: "", passengers: 1 },
  });

  const { tripType, date, time } = watch();

  const onSubmit = (values: EnquiryValues) => {
    window.open(buildWhatsAppLink(enquiryMessage(values)), "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp");
  };

  /** A native date or time input, drawn to match the other fields. */
  const picker = (name: "date" | "time", value: string, empty: string, Icon: typeof Clock) => (
    <div className="relative">
      <span
        aria-hidden="true"
        className={cn(
          field,
          "pointer-events-none flex items-center gap-2",
          !value && "text-muted-foreground",
          errors[name] && "border-destructive",
        )}
      >
        <Icon className="size-4 shrink-0 text-navy-800" />
        {value ? (name === "date" ? showDate(value) : showTime(value)) : empty}
      </span>
      <input
        id={`enquiry-${name}`}
        type={name}
        aria-invalid={!!errors[name]}
        onFocus={name === "date" ? setMinToday : undefined}
        onClick={(event) => event.currentTarget.showPicker?.()}
        className="absolute inset-0 w-full cursor-pointer rounded-btn opacity-0 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:outline-none"
        {...register(name)}
      />
    </div>
  );

  return (
    <div className="rounded-2xl bg-white p-4 border border-border sm:p-8">
      <h2 className="mb-4 text-30">{t("Quick Enquiry / Booking")}</h2>
      <form onSubmit={handleSubmit(onSubmit)} aria-label="Get a fare on WhatsApp" noValidate>
        <fieldset className="mb-4">
          <legend className="sr-only">Trip type</legend>
          <div className="grid grid-cols-4 rounded-btn bg-muted p-1">
            {tripTypes.map((type) => (
              <label key={type.value} className="relative cursor-pointer text-center">
                <input
                  type="radio"
                  value={type.value}
                  className="peer sr-only"
                  {...register("tripType", { onChange: () => resetField("drop") })}
                />
                {tripType === type.value ? (
                  <m.span
                    layoutId="trip-indicator"
                    transition={{ type: "spring", stiffness: 400, damping: 40 }}
                    className="absolute inset-0 rounded-lg bg-white shadow-sm"
                  />
                ) : null}
                <span
                  className={cn(
                    "relative block rounded-lg py-2 text-sm font-medium peer-focus-visible:ring-2 peer-focus-visible:ring-gold-500",
                    tripType === type.value ? "text-navy-800" : "text-muted-foreground",
                  )}
                >
                  {t(type.label)}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid grid-cols-2 gap-3">
          <div className="col-span-2">
            <Label htmlFor="enquiry-pickup">Pickup</Label>
            <div className="relative">
              <MapPin aria-hidden="true" className="pointer-events-none absolute top-4 left-3 size-4 text-navy-800" />
              <input
                id="enquiry-pickup"
                placeholder={t("Area or address")}
                autoComplete="street-address"
                aria-invalid={!!errors.pickup}
                className={cn(field, "pl-9")}
                {...register("pickup")}
              />
            </div>
            <FieldError message={errors.pickup?.message} />
          </div>

          <div className="col-span-2">
            <Label htmlFor="enquiry-drop">
              {tripType === "tour" ? "Choose a tour" : tripType === "airport" ? "Airport terminal" : "Drop"}
            </Label>
            <div className="relative">
              <MapPin aria-hidden="true" className="pointer-events-none absolute top-4 left-3 size-4 text-navy-800" />
              {tripType === "tour" ? (
                <select id="enquiry-drop" aria-invalid={!!errors.drop} className={cn(field, "pl-9")} {...register("drop")}>
                  <option value="">{t("Select a tour")}</option>
                  {packages.map((pkg) => (
                    <option key={pkg.slug} value={pkg.title}>
                      {t(pkg.title)}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id="enquiry-drop"
                  placeholder={tripType === "airport" ? "RGIA Shamshabad" : t("Where are you going?")}
                  aria-invalid={!!errors.drop}
                  className={cn(field, "pl-9")}
                  {...register("drop")}
                />
              )}
            </div>
            <FieldError message={errors.drop?.message} />
          </div>

          <div>
            <Label htmlFor="enquiry-date">Date</Label>
            {picker("date", date, t("Select date"), CalendarDays)}
            <FieldError message={errors.date?.message} />
          </div>
          <div>
            <Label htmlFor="enquiry-time">Time</Label>
            {picker("time", time, t("Select time"), Clock)}
            <FieldError message={errors.time?.message} />
          </div>

          <Controller
            name="passengers"
            control={control}
            render={({ field: { value, onChange } }) => (
              <div className="col-span-2 flex items-center justify-between gap-3">
                <span id="enquiry-passengers" className="text-sm font-medium text-navy-800">
                  {t("Passengers")}
                </span>
                <div role="group" aria-labelledby="enquiry-passengers" className="flex items-center rounded-btn border border-input">
                  <button
                    type="button"
                    aria-label="Fewer passengers"
                    disabled={value <= 1}
                    onClick={() => onChange(value - 1)}
                    className="flex size-12 cursor-pointer items-center justify-center rounded-btn disabled:cursor-default disabled:opacity-30"
                  >
                    <Minus className="size-4" aria-hidden="true" />
                  </button>
                  <output aria-live="polite" className="w-8 text-center text-base font-semibold tabular-nums">
                    {value}
                  </output>
                  <button
                    type="button"
                    aria-label="More passengers"
                    disabled={value >= 20}
                    onClick={() => onChange(value + 1)}
                    className="flex size-12 cursor-pointer items-center justify-center rounded-btn disabled:cursor-default disabled:opacity-30"
                  >
                    <Plus className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}
          />
        </div>

        <Button type="submit" variant="gold" size="lg" className="mt-4 w-full">
          <MessageCircle aria-hidden="true" />
          {t("Get fare on WhatsApp")}
        </Button>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          {t("Reply on WhatsApp in a few minutes.")}
        </p>
      </form>
    </div>
  );
}
