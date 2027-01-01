import SiteMarkup from "@/components/SiteMarkup";
import EngineBoot from "@/components/EngineBoot";

// Fully static page: prerendered at build time, served from the edge.
// Personalization (?client=…&city=…&gap=…) is applied client-side by the
// engine, exactly as in the approved HTML prototype.
export default function Page() {
  return (
    <>
      <SiteMarkup />
      <EngineBoot />
    </>
  );
}
