import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { CalendarDays, MessageCircle } from "lucide-react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
import { fleet } from "../../data/fleet";
import { cn } from "../../lib/utils";
import { buildWhatsAppLink } from "../../lib/whatsapp";
import { Button } from "../ui/button";
import { Calendar } from "../ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Input } from "../ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import { Tabs, TabsList, TabsTrigger } from "../ui/tabs";

const tripTypes = [
  { value: "local", label: "Local" },
  { value: "outstation", label: "Outstation" },
  { value: "airport", label: "Airport" },
  { value: "tour", label: "Tour Package" },
] as const;

type TripType = (typeof tripTypes)[number]["value"];

const enquirySchema = z.object({
  tripType: z.enum(["local", "outstation", "airport", "tour"]),
  pickup: z.string().trim().min(1, "Please enter a pickup location"),
  drop: z.string().trim().optional(),
  date: z.date({ error: "Please choose a travel date" }),
  time: z.string().min(1, "Please choose a time"),
  vehicle: z.string().min(1, "Please choose a vehicle"),
  name: z.string().trim().min(2, "Please enter your name"),
  phone: z
    .string()
    .trim()
    .regex(
      /^(?:\+91[\s-]?|0)?[6-9]\d{9}$/,
      "Enter a valid 10-digit Indian mobile number",
    ),
});

type EnquiryValues = z.infer<typeof enquirySchema>;

const tripTypeLabels: Record<TripType, string> = {
  local: "Local",
  outstation: "Outstation",
  airport: "Airport",
  tour: "Tour Package",
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-xs font-medium text-destructive">{message}</p>;
}

export function QuickEnquiry() {
  const {
    control,
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      tripType: "local",
      pickup: "",
      drop: "",
      date: undefined,
      time: "",
      vehicle: "Any vehicle",
      name: "",
      phone: "",
    },
  });

  const tripType = watch("tripType");
  const dropLabel = tripType === "tour" ? "Destination / package" : "Drop location";
  const dropPlaceholder =
    tripType === "tour"
      ? "e.g. Tirupati Darshan"
      : tripType === "airport"
        ? "e.g. RGIA Airport, Shamshabad"
        : "Where are you going?";

  const onSubmit = (values: EnquiryValues) => {
    const lines = [
      "Hello Ganadeep Sai Tours, I would like to enquire about a cab.",
      "",
      `Trip type: ${tripTypeLabels[values.tripType]}`,
      `Pickup: ${values.pickup}`,
    ];
    if (values.drop) lines.push(`Drop: ${values.drop}`);
    lines.push(
      `Date: ${format(values.date, "PPP")}`,
      `Time: ${values.time}`,
      `Vehicle: ${values.vehicle}`,
      `Name: ${values.name}`,
      `Phone: ${values.phone}`,
    );
    window.open(buildWhatsAppLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    toast.success("Opening WhatsApp…");
  };

  return (
    <Card className="w-full rounded-2xl shadow-xl">
      <CardHeader className="pb-2">
        <CardTitle className="font-display text-2xl">Book your cab</CardTitle>
        <p className="text-sm text-muted-foreground">
          Tell us your trip — we reply on WhatsApp with the fare in minutes.
        </p>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4"
          noValidate
        >
          <Controller
            name="tripType"
            control={control}
            render={({ field }) => (
              <Tabs
                value={field.value}
                onValueChange={(value: string) =>
                  field.onChange(value as TripType)
                }
                className="w-full"
              >
                <TabsList className="grid h-auto w-full grid-cols-4 gap-1 p-1">
                  {tripTypes.map((type) => (
                    <TabsTrigger
                      key={type.value}
                      value={type.value}
                      className="px-1 py-2 text-xs font-semibold sm:text-sm"
                    >
                      {type.label}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
            )}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="enquiry-pickup"
                className="mb-1.5 block text-sm font-semibold text-navy-800"
              >
                Pickup location
              </label>
              <Input
                id="enquiry-pickup"
                placeholder="e.g. KPHB Colony, Hyderabad"
                autoComplete="street-address"
                {...register("pickup")}
              />
              <FieldError message={errors.pickup?.message} />
            </div>
            <div>
              <label
                htmlFor="enquiry-drop"
                className="mb-1.5 block text-sm font-semibold text-navy-800"
              >
                {dropLabel}
              </label>
              <Input
                id="enquiry-drop"
                placeholder={dropPlaceholder}
                {...register("drop")}
              />
              <FieldError message={errors.drop?.message} />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <span className="mb-1.5 block text-sm font-semibold text-navy-800">
                Travel date
              </span>
              <Controller
                name="date"
                control={control}
                render={({ field }) => (
                  <Popover>
                    <PopoverTrigger
                      className={cn(
                        "flex h-10 w-full items-center rounded-md border border-input bg-background px-3 py-2 text-sm font-normal ring-offset-background transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                        !field.value && "text-muted-foreground",
                      )}
                    >
                      <CalendarDays
                        className="mr-2 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      {field.value
                        ? format(field.value, "PPP")
                        : "Pick a date"}
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={field.value}
                        onSelect={field.onChange}
                        disabled={{ before: new Date() }}
                      />
                    </PopoverContent>
                  </Popover>
                )}
              />
              <FieldError message={errors.date?.message} />
            </div>
            <div>
              <label
                htmlFor="enquiry-time"
                className="mb-1.5 block text-sm font-semibold text-navy-800"
              >
                Pickup time
              </label>
              <Input id="enquiry-time" type="time" {...register("time")} />
              <FieldError message={errors.time?.message} />
            </div>
          </div>

          <div>
            <span className="mb-1.5 block text-sm font-semibold text-navy-800">
              Vehicle
            </span>
            <Controller
              name="vehicle"
              control={control}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Any vehicle" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Any vehicle">Any vehicle</SelectItem>
                    {fleet.map((vehicle) => (
                      <SelectItem key={vehicle.slug} value={vehicle.name}>
                        {vehicle.name} ({vehicle.seatsLabel} seater)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            <FieldError message={errors.vehicle?.message} />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="enquiry-name"
                className="mb-1.5 block text-sm font-semibold text-navy-800"
              >
                Your name
              </label>
              <Input
                id="enquiry-name"
                placeholder="Full name"
                autoComplete="name"
                {...register("name")}
              />
              <FieldError message={errors.name?.message} />
            </div>
            <div>
              <label
                htmlFor="enquiry-phone"
                className="mb-1.5 block text-sm font-semibold text-navy-800"
              >
                Phone number
              </label>
              <Input
                id="enquiry-phone"
                type="tel"
                inputMode="numeric"
                placeholder="10-digit mobile number"
                autoComplete="tel"
                {...register("phone")}
              />
              <FieldError message={errors.phone?.message} />
            </div>
          </div>

          <Button
            type="submit"
            className="h-11 w-full bg-gold-500 text-base font-semibold text-navy-900 hover:bg-gold-300"
          >
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Get Fare on WhatsApp
          </Button>
          <p className="text-center text-xs text-muted-foreground">
            No advance needed to enquire — confirm only after we share the
            fare. We reply on WhatsApp, usually within minutes.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}
