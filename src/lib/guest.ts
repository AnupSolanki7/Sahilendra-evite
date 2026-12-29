export function timeRemaining(target: number, now: number) {
  const seconds = Math.max(0, Math.floor((target - now) / 1000));
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor(seconds / 3600) % 24,
    minutes: Math.floor(seconds / 60) % 60,
    seconds: seconds % 60,
  };
}

export function composeReply(couple: string, name: string, attending: string, note: string) {
  if (!name.trim() || !attending.trim()) return "";
  return [`Wedding RSVP for ${couple}`, name.trim(), attending, note.trim()].filter(Boolean).join("\n");
}

export function whatsappUrl(number: string, message: string) {
  return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
