import { MarketingPage, metadataFor } from "@/lib/marketing";

const route = "/experience/tower-installation";
export const metadata = metadataFor(route);
export default function Page() { return <MarketingPage route={route} />; }
