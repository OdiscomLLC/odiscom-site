import "../globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SectionLayout({ children }: { children: React.ReactNode }) {
  return <>
    <a href="#main-content" className="sr-only focus:not-sr-only">Skip to content</a>
    <Navbar />
    <div id="main-content">{children}</div>
    <Footer />
  </>;
}
