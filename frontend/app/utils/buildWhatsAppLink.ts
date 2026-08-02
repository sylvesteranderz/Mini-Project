export function buildWhatsAppLink(phone: string, message: string) {
  const normalized = phone.replace(/[^\d+]/g, "");
  const international = normalized.startsWith("+")
    ? normalized.slice(1)
    : normalized.startsWith("0")
      ? `233${normalized.slice(1)}`
      : normalized.startsWith("233")
        ? normalized
        : `233${normalized}`;

  return `https://wa.me/${international}?text=${encodeURIComponent(message)}`;
}