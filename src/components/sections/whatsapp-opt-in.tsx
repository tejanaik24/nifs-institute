import type { ComponentProps } from "react";

export function WhatsAppOptIn(props: ComponentProps<"input">) {
  return (
    <label className="flex items-start gap-3 text-sm">
      <input name="whatsappOptIn" {...props} type="checkbox" className="mt-1 size-4 shrink-0" />
      <span>Send me a WhatsApp message from NIFS about this submission (optional).</span>
    </label>
  );
}
