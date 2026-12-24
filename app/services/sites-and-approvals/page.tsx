import { MarketingPage, metadataFor } from "@/lib/marketing";

const route = "/services/sites-and-approvals";
export const metadata = metadataFor(route);
export default function Page() { return <MarketingPage route={route} />; }
