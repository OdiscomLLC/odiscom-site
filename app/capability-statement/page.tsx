import { MarketingPage, metadataFor } from "@/lib/marketing";

const route = "/capability-statement";
export const metadata = metadataFor(route);
export default function Page() { return <MarketingPage route={route} />; }
