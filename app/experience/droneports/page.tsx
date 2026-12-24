import { MarketingPage, metadataFor } from "@/lib/marketing";

const route = "/experience/droneports";
export const metadata = metadataFor(route);
export default function Page() { return <MarketingPage route={route} />; }
