import * as React from "react";
import { Toaster as SonnerToaster, type ToasterProps } from "sonner";

function Toaster({ ...props }: ToasterProps) {
  return (
    <SonnerToaster
      richColors={false}
      position="top-center"
      // Sonner theme variables carry the navy/gold look; classNames below
      // reinforce the sub-element styling.
      style={
        {
          "--normal-bg": "#0b1f3a",
          "--normal-border": "rgba(201, 162, 39, 0.4)",
          "--normal-text": "#f8f6f1",
          "--border-radius": "0.75rem",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "bg-navy-800 text-cream border border-gold-500/40 shadow-lg",
          title: "text-cream font-medium",
          description: "text-cream/80",
          actionButton: "bg-gold-500 text-navy-800",
          cancelButton: "bg-navy-700 text-cream",
          closeButton: "bg-navy-700 text-cream border-gold-500/40",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
