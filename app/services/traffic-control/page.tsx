import { MarketingPage, metadataFor } from "@/lib/marketing";

const route = "/services/traffic-control";
export const metadata = metadataFor(route);
export default function Page() { return <MarketingPage route={route} />; }
