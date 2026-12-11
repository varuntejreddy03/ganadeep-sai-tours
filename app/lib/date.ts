import { z } from "zod";

// "en-CA" gives YYYY-MM-DD in local time, the format <input type="date"> uses.
const today = () => new Date().toLocaleDateString("en-CA");

export const travelDate = z
  .string()
  .min(1, "Please choose a travel date")
  .refine((value) => value >= today(), "Please choose today or a later date");

// Set on focus, not at render, so the build date is never baked into the HTML.
export function setMinToday(event: { currentTarget: HTMLInputElement }) {
  event.currentTarget.min = today();
}

export function formatDate(value: string) {
  return new Date(`${value}T00:00`).toLocaleDateString("en-IN", { dateStyle: "long" });
}
