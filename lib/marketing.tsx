import type { Metadata } from "next";
import Script from "next/script";
import pages from "./site-pages.json";

type Route = keyof typeof pages;
const base = "https://www.odiscom.com";

export function metadataFor(route: Route): Metadata {
  const {title, description} = pages[route];
  const url = base + route;
  const image = base + "/web/social.jpg";
  return {
    title, description, alternates: {canonical: url},
    openGraph: {type: "website", url, title: title+" | Odiscom LLC", siteName: "Odiscom LLC", description, images: [image]},
    twitter: {card: "summary_large_image", title, description, images: [image]},
  };
}

// HTML is authored in this repository. No request data is inserted in the markup.
export function MarketingPage({ route }: { route: Route }) {
  return <>
    <link rel="stylesheet" href="/web/site.css" />
    <div dangerouslySetInnerHTML={{__html: pages[route].html}} />
    <Script src="/web/site.js" strategy="afterInteractive" />
  </>;
}
