import type { NextConfig } from "next";

const retiredAssets = [
  "/images/Fiber/trenching_pic.jpg",
  "/images/Towers/South_Tower.jpg",
  "/images/construction/construction-crew.jpg",
  "/images/evcs/evcs_sim__before.png",
  "/images/evcs/evcs_sim_after.png",
  "/images/illustrations/fiber-ila-facility.webp",
  "/images/illustrations/telecom-site-review.webp",
  "/images/people/clients.png",
  "/images/people/jacob_site_walk.jpg",
  "/images/projects/fremont-das-electrical.webp",
  "/images/projects/fremont-das-mounting-detail.png",
  "/images/projects/rmv-bucker-foundation.webp",
  "/images/projects/rmv-bucker-model.webp",
  "/images/projects/rmv-bucker-roof.webp",
  "/images/projects/rmv-gavilan-fascia.webp",
  "/images/projects/rmv-horton-elevations.webp",
  "/images/projects/tds-helena-trench-detail.png",
  "/images/tower/tower-crew.jpg",
  "/logos/ATC.png",
  "/logos/SBA.png",
  "/logos/adb.png",
  "/logos/att.png",
  "/logos/crowncastle.png",
  "/logos/ebi.png",
  "/logos/ericsson.png",
  "/logos/foresight.png",
  "/logos/harmoni.png",
  "/logos/nextlink.png",
  "/logos/nokia.png",
  "/logos/smartlink.png",
  "/logos/sonic.png",
  "/logos/squan.png",
  "/logos/tds.png",
  "/logos/verizon.png",
  "/logos/verticalbridge.png",
  "/logos/zayo.png"
];
const config: NextConfig = {
  async redirects() {
    return [
      { source: "/:path*", has: [{type: "host" as const, value: "odiscom.com"}],
        destination: "https://www.odiscom.com/:path*", permanent:true },
      ...retiredAssets.map(source=>({source, destination:"/case-studies", permanent:false}))
    ];
  }
};
export default config;
