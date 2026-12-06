import type { Metadata } from "next";
import { JsonLd } from "@/components/json-ld";
import { faqLd, page, pageGraph, pageMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/contact-form";
import { FaqList } from "@/components/faq-list";
import { HashScroll } from "@/components/hash-scroll";
import { duskOnWhite } from "@/lib/dusk";
import { FAQ } from "@/lib/faq";
import { u } from "@/lib/lenis";

export const metadata: Metadata = pageMetadata("/contact");

// Figma "Contact" (1440 x 1807): radial dusk behind the page, white below it. The FAQ sits under the form (no CTA box here); the footer comes from the root layout.
const link = "transition-colors duration-200 hover:text-crimson";

/** Round white icon from the contact block in Figma. */
const Dot = ({ children }: { children: React.ReactNode }) => (
  <span aria-hidden className="flex shrink-0 items-center justify-center rounded-full bg-white text-[#0b3a5c]" style={{ width: u(24), height: u(24) }}>
    <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: u(14), height: u(14) }}>
      {children}
    </svg>
  </span>
);

export default function Page() {
  return (
    <main className="relative overflow-hidden bg-white text-white" style={{ paddingTop: u(800) }}>
      <JsonLd data={pageGraph(page("/contact"), [faqLd(FAQ)], "ContactPage")} />
      <HashScroll />
      <div aria-hidden className="absolute inset-x-0 top-0" style={{ height: u(1018.4), backgroundImage: duskOnWhite }} />

      <h1 className="absolute" style={{ left: u(91), top: u(202.2), fontSize: u(100), lineHeight: u(108) }}>
        Let’s Work
        <br />
        Together
      </h1>

      <address className="absolute not-italic" style={{ left: u(91), top: u(454.7), fontSize: u(16), lineHeight: u(20) }}>
        Moonstone Multimedia LLP
        <br />
        <br />
        Office No. HD-116, Building 4, Nesco IT Park,
        <br />
        Western Express Highway, Goregaon East,
        <br />
        Mumbai, Maharashtra – 400063
      </address>

      <div className="absolute" style={{ left: u(91), top: u(579.7), fontSize: u(16), lineHeight: u(20) }}>
        <div className="flex items-center" style={{ gap: u(14) }}>
          <Dot>
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
          </Dot>
          <a href="tel:+919874325470" className={link}>
            +91 98743 25470
          </a>
        </div>
        <div className="flex items-start" style={{ gap: u(14), marginTop: u(18) }}>
          <Dot>
            <path d="M4 5h16a1 1 0 0 1 1 1v.4l-9 5.6-9-5.6V6a1 1 0 0 1 1-1zm-1 4.1V18a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1V9.1l-8.5 5.3a1 1 0 0 1-1 0z" />
          </Dot>
          <p>
            For Queries:
            <br />
            <a href="mailto:moonstonemultimedia@gmail.com" className={link}>
              moonstonemultimedia@gmail.com
            </a>
            <br />
            <br />
            For Sponsorship:
            <br />
            <a href="mailto:sayanid@moonstonemultimedia.com" className={link}>
              sayanid@moonstonemultimedia.com
            </a>
          </p>
        </div>
      </div>

      <ContactForm />
      <FaqList />
    </main>
  );
}
