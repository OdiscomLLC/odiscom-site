import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BottomCta from "@/components/BottomCta";
import { socialMetadata } from "@/lib/social-metadata";

export const metadata: Metadata = socialMetadata("About Odiscom & Our Leadership", "Meet Jeff Johnson, Jacob Goralski, P.E., and Bret Bachert. Odiscom connects site acquisition, engineering and construction capabilities from League City, Texas.", "/about", "about");

const leaders = [
  { name: "Jeff Johnson", role: "Founder & CEO", text: "Jeff founded Odiscom in 2015 and leads company strategy, client relationships and infrastructure business development. He connects operators and delivery partners with the Odiscom team for fiber, wireless and related infrastructure opportunities.", focus: "Company strategy · Client relationships · Infrastructure opportunities", href: "/services", link: "Explore Odiscom’s capabilities" },
  { name: "Jacob Goralski, P.E.", role: "President & Managing Partner", text: "Jacob leads engineering, technical review and multidisciplinary A&E delivery. His project work includes fiber permit packages, ILA and hut site engineering, DAS construction documents, and civil, structural and electrical coordination.", focus: "Engineering leadership · PE review · Drawing-package coordination", href: "/case-studies", link: "See engineering project experience" },
  {
    name: "Bret Bachert",
    role: "Chief Operating Officer",
    text: "Bret is a senior executive with over 20 years of experience in telecommunications, engineering, construction, and infrastructure development. Across his career, Bret has worked on projects with contract values of up to $100 million.",
    federalWork: "His federal infrastructure work has supported the Federal Aviation Administration (FAA), U.S. Customs and Border Protection (CBP), and U.S. Forest Service (USFS).",
    background: [
      "Bret has led multidisciplinary teams, managed complex infrastructure programs, and directed strategic business and operational initiatives.",
      "His expertise includes wireless and fiber network development, civil and structural engineering coordination, regulatory compliance, environmental permitting, site acquisition, procurement, and construction management. He has also worked on infrastructure for advanced air mobility and unmanned aircraft systems.",
      "He holds a Bachelor of Science in Project Management, general contractor licenses, OSHA 30-Hour certification, and FAA Part 107 pilot certification.",
    ],
    href: "mailto:bret.bachert@odiscom.com",
    link: "Email Bret about your project",
  },
];

export default function AboutPage() {
  return <main className="text-slate-900">
    <section className="bg-[#f7fbfb]"><div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:px-8 lg:py-20">
      <div><p className="text-sm font-semibold uppercase tracking-widest text-[#166e68]">About Odiscom</p><h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight md:text-6xl">Engineering experience. A broader delivery team.</h1><p className="mt-6 text-lg leading-8 text-slate-600">Established in 2015 and based in League City, Texas, Odiscom LLC provides A&E services for fiber, wireless, tower and related infrastructure. We support operators, engineering firms, prime contractors and infrastructure owners with defined technical scopes and ongoing program support.</p><div className="mt-7 flex flex-wrap gap-3"><Link href="/case-studies" className="rounded-full bg-[#166e68] px-6 py-3 font-semibold text-white">See our project experience</Link><a href="/Odiscom-Capability-Statement.pdf" className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-[#166e68]">Download company capabilities</a></div></div>
      <figure className="overflow-hidden rounded-3xl border border-slate-200 bg-white"><Image src="/images/people/jacob_site_walk.jpg" alt="Jacob Goralski documenting field conditions during a telecommunications site walk" width={963} height={720} priority sizes="(min-width: 1024px) 500px, 100vw" className="w-full object-cover" /><figcaption className="px-6 py-4 text-sm leading-6 text-slate-600">Jacob Goralski, P.E., documenting existing conditions in the field. Site information informs our engineering and construction documents.</figcaption></figure>
    </div></section>
    <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-widest text-[#166e68]">Our leadership</p>
      <h2 className="mt-3 text-3xl font-semibold">The people behind your project.</h2>
      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {leaders.map(person => (
          <article key={person.name} className="flex flex-col rounded-3xl border border-slate-200 p-7">
            <h3 className="text-2xl font-semibold">{person.name}</h3>
            <p className="mt-3 font-medium text-[#166e68]">{person.role}</p>
            <p className="mt-5 leading-7 text-slate-600">{person.text}</p>
            {person.federalWork && <p className="mt-3 leading-7 text-slate-600">{person.federalWork}</p>}
            {person.background ? (
              <details className="mt-5 border-t border-slate-200 pt-5">
                <summary className="cursor-pointer font-semibold text-[#166e68] hover:underline">
                  Experience and credentials
                </summary>
                {person.background.map(paragraph => (
                  <p key={paragraph} className="mt-4 leading-7 text-slate-600">{paragraph}</p>
                ))}
              </details>
            ) : (
              <p className="mt-5 border-t border-slate-200 pt-5 text-sm leading-6 text-slate-500">{person.focus}</p>
            )}
            <Link href={person.href} className="mt-auto pt-6 font-semibold text-[#166e68]">{person.link} →</Link>
          </article>
        ))}
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-8"><div className="rounded-3xl bg-[#f0f7f7] p-8 md:p-10"><p className="text-sm font-semibold uppercase tracking-widest text-[#166e68]">Engineering practice</p><h2 className="mt-3 text-3xl font-semibold">Project requirements set the engineering scope.</h2><p className="mt-5 max-w-3xl leading-8 text-slate-600">Odiscom LLC is a Texas engineering firm, registration F-23951. Professional engineering review, jurisdiction requirements and signing/sealing needs are coordinated for each assigned project. Our published experience includes programs in Montana, Idaho, Texas, California, Washington and Florida.</p><div className="mt-6 flex flex-wrap gap-5"><Link href="/services/fiber" className="font-semibold text-[#166e68]">Fiber & OSP →</Link><Link href="/services/wireless" className="font-semibold text-[#166e68]">Wireless & DAS →</Link><Link href="/services/fiber-facilities" className="font-semibold text-[#166e68]">Fiber facilities →</Link></div></div></section>
    <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-8"><h2 className="text-3xl font-semibold">One Odiscom brand. The right delivery company.</h2><p className="mt-5 max-w-3xl leading-8 text-slate-600">Start with the project. We coordinate the engineering and construction scopes and identify the service provider for each engagement.</p><div className="mt-8 grid gap-8 md:grid-cols-2"><article className="rounded-3xl border border-slate-200 p-8"><h3 className="text-2xl font-semibold">Odiscom LLC · A&E</h3><p className="mt-4 leading-8 text-slate-600">Fiber/OSP, site acquisition, joint use, civil, structural and electrical engineering, permit packages and construction-phase technical support.</p><p className="mt-4 leading-7 text-slate-600">51% woman-owned · Texas engineering firm F-23951</p><Link href="/services" className="mt-5 inline-block font-semibold text-[#166e68]">Explore engineering services →</Link></article><article className="rounded-3xl bg-[#0f3f3b] p-8 text-white"><h3 className="text-2xl font-semibold">Odiscom Construction LLC</h3><p className="mt-4 leading-8 text-white/80">Our separate construction company provides telecom, civil, utility and related site-development construction services. Coordinate an engineering package, a construction scope, or both with the Odiscom team.</p><a href="https://www.odiscomconstruction.com/" className="mt-5 inline-block font-semibold text-white underline underline-offset-4">Visit Odiscom Construction ↗</a></article></div></section>
    <BottomCta title="Put the right Odiscom team on your project." description="Contact the Odiscom team for business development, project scoping and coordination with our engineering or construction team." />
  </main>;
}
