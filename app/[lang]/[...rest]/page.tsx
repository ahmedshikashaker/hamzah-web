import { notFound } from "next/navigation";

// Any unknown path below a locale renders the localized not-found page (HTTP 404).
export default function CatchAllNotFound() {
  notFound();
}
