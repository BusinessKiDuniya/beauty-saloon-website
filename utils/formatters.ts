/**
 * Formats an Indian phone number string into +91 XXXXX XXXXX
 */
export function formatPhone(phone: string): string {
  const cleaned = ("" + phone).replace(/\D/g, "");
  const match = cleaned.match(/^(?:91)?(\d{5})(\d{5})$/);
  if (match) {
    return `+91 ${match[1]} ${match[2]}`;
  }
  return phone;
}

/**
 * Converts a text string into a URL-friendly slug
 */
export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-") // Replace spaces with -
    .replace(/[^\w\-]+/g, "") // Remove all non-word chars
    .replace(/\-\-+/g, "-"); // Replace multiple - with single -
}

/**
 * Strips @ or full URL from an Instagram handle
 */
export function cleanInstagramHandle(input: string): string {
  if (!input) return "";
  let handle = input.trim();
  if (handle.includes("instagram.com/")) {
    handle = handle.split("instagram.com/")[1].split("/")[0].split("?")[0];
  }
  if (!handle.startsWith("@")) {
    handle = `@${handle}`;
  }
  return handle;
}

/**
 * Formats a number to INR currency representation
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}
