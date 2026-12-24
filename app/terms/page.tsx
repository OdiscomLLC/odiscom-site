import { MarketingPage, metadataFor } from "@/lib/marketing";

const route = "/terms";
export const metadata = metadataFor(route);
export default function Page() { return <MarketingPage route={route} />; }
