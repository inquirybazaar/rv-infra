import { MapPin, Phone, Mail, Wrench } from "lucide-react";
import Reveal from "@/components/Reveal";
import QuoteForm from "@/components/QuoteForm";
import { company } from "@/data/site";
import BgHeader from "@/components/BgHeader";
import LocationMap from "@/components/Map";
import { pageSeo, buildMetadata } from "@/data/seo";

export const metadata = buildMetadata(pageSeo.contact);

const mapUrl = (address) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

const telUrl = (number) => `tel:${number.replace(/[^\d+]/g, "")}`;

function ContactLink({ href, children, external }) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className="break-words underline-offset-2 transition-colors hover:text-navy hover:underline focus-visible:text-navy focus-visible:underline"
    >
      {children}
    </a>
  );
}

export default function Contact() {
  const cards = [
    [
      MapPin,
      "Registered Office",
      <ContactLink href={mapUrl(company.regOffice)} external>
        {company.regOffice}
      </ContactLink>,
    ],
    [
      Wrench,
      "Workshop",
      <ContactLink href={mapUrl(company.workshop)} external>
        {company.workshop}
      </ContactLink>,
    ],
    [
      Phone,
      "Phone",
      <>
        <div>
          {company.phones.map((p, i) => (
            <span key={p}>
              {i > 0 && ", "}
              <ContactLink href={telUrl(p)}>{p}</ContactLink>
            </span>
          ))}
        </div>
        <div>
          Mobile:{" "}
          <ContactLink href={telUrl(`+91${company.mobile}`)}>
            {company.mobile}
          </ContactLink>
        </div>
      </>,
    ],
    [
      Mail,
      "Email",
      <ContactLink href={`mailto:${company.email}`}>{company.email}</ContactLink>,
    ],
  ];

  return (
    <>
      <BgHeader
        title="Contact Us"
        eyebrow="Let Us Know your Query"
        accent="#f9c32f"
        text="We have a large variety of Machinery Equipment"
        backgroundImage="/contact_hero_.png"
      />

<section className="container-x grid gap-10 py-6 lg:grid-cols-[1fr_1.3fr]">
  <div className="space-y-4">
    {cards.map(([I, t, v], i) => (
      <Reveal key={t} delay={i * 0.08}>
        <div className="group flex gap-4 rounded-xl border border-slate-100 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand hover:bg-navy hover:shadow-lg focus-within:border-brand focus-within:bg-navy">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand text-navy transition duration-300 group-hover:bg-white">
            <I size={20} />
          </span>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-navy transition-colors duration-300 group-hover:text-brand group-focus-within:text-brand">
              {t}
            </div>
            <div className="text-sm text-slate-500 transition-colors duration-300 group-hover:text-white group-focus-within:text-white">
              {v}
            </div>
          </div>
        </div>
      </Reveal>
    ))}

    <p className="px-1 text-xs text-slate-400">
      CIN {company.cin} · GSTIN {company.gstin} · PAN {company.pan}
    </p>
  </div>

  <Reveal x={40} y={0}>
    <div className="rounded-2xl border border-slate-100 p-6 shadow-xl">
      <QuoteForm />
    </div>
  </Reveal>
</section>

      <LocationMap showCta={false} />
    </>
  );
}