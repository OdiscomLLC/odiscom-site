import { MarketingPage, metadataFor } from "@/lib/marketing";

const route = "/services/fiber-and-facilities";
export const metadata = metadataFor(route);
export default function Page() { return <MarketingPage route={route} />; }
