import { z } from "zod";

// Accepts "98765 43210", "+91-98765-43210" etc.
export const indianMobile = z
  .string()
  .transform((value) => value.replace(/[\s-]/g, ""))
  .pipe(
    z
      .string()
      .regex(/^(?:\+91|0)?[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number"),
  );
