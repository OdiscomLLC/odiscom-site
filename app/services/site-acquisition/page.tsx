import { MarketingPage, metadataFor } from "@/lib/marketing";

const route = "/services/site-acquisition";
export const metadata = metadataFor(route);
export default function Page() { return <MarketingPage route={route} />; }
