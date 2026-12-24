import { MarketingPage, metadataFor } from "@/lib/marketing";

const route = "/case-studies/wireless-site-searches";
export const metadata = metadataFor(route);
export default function Page() { return <MarketingPage route={route} />; }
