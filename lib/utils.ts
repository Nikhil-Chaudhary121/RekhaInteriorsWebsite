/** Join class names, ignoring falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Build the WhatsApp click-to-chat URL. */
export function whatsappUrl(number: string, message: string) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

/** Zero-pad a number: 3 -> "03". */
export const pad = (n: number) => String(n).padStart(2, "0");
