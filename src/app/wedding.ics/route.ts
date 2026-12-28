import { coupleName, wedding } from "@/data/wedding";
import { makeCalendar } from "@/lib/calendar";

export const dynamic = "force-static";

export function GET() {
  return new Response(makeCalendar(coupleName, wedding.events), {
    headers: { "Content-Type": "text/calendar; charset=utf-8" },
  });
}
