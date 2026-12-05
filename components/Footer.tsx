import Link from "next/link";
import { PhoneIcon, MapPinIcon, ClockIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";
import { clinic, hoursNote } from "@/lib/content";

export function Footer() {
  return (
    <footer className="bg-navy-900 text-navy-100">
      <div className="container-responsive grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-xl font-extrabold tracking-tight text-white">
            {clinic.name}
          </p>
          <p className="mt-3 max-w-sm text-[0.95rem] leading-relaxed">
            A DHA-registered property dealer in Phase 4, DHA, Lahore —
            houses and plots for sale, purchase and rent, handled by the
            owner, Muhammad Asif Ur Rehman.
          </p>
          <p className="mt-4 flex items-center gap-2 text-[0.95rem] font-semibold text-white">
            <ShieldCheckIcon className="h-5 w-5 text-gold" aria-hidden="true" />
            DHA-registered dealer · {clinic.dhaRegistration}
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white">
            Visit us
          </p>
          <p className="mt-3 flex items-start gap-2 text-[0.95rem] leading-relaxed">
            <MapPinIcon className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
            <a
              href={clinic.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="underline-offset-2 hover:text-white hover:underline"
            >
              {clinic.address}
            </a>
          </p>
          <p className="mt-3 flex items-center gap-2 text-[0.95rem]">
            <PhoneIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <a
              href={`tel:${clinic.phoneTel}`}
              className="font-semibold text-white underline-offset-2 hover:underline"
            >
              {clinic.phoneDisplay}
            </a>
          </p>
          <p className="mt-3 text-[0.95rem] leading-relaxed">
            Call or WhatsApp — the same number for both.{" "}
            <a
              href={clinic.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-white underline-offset-2 hover:underline"
            >
              Message us on WhatsApp
            </a>
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white">
            Opening hours
          </p>
          <p className="mt-3 flex items-start gap-2 text-[0.95rem] leading-relaxed">
            <ClockIcon className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
            {hoursNote}
          </p>
          <p className="mt-3 text-[0.95rem] leading-relaxed">
            WhatsApp messages are answered during office hours.
          </p>
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-white">
            What we do
          </p>
          <ul className="mt-3 space-y-2 text-[0.95rem] leading-relaxed">
            <li>
              <Link href="#services" className="underline-offset-2 hover:text-white hover:underline">
                Buying in DHA
              </Link>
            </li>
            <li>
              <Link href="#services" className="underline-offset-2 hover:text-white hover:underline">
                Selling your property
              </Link>
            </li>
            <li>
              <Link href="#services" className="underline-offset-2 hover:text-white hover:underline">
                Renting in DHA
              </Link>
            </li>
            <li>
              <Link href="#book" className="underline-offset-2 hover:text-white hover:underline">
                Enquire now
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-responsive flex flex-col gap-2 py-5 text-sm text-navy-200 sm:flex-row sm:items-center sm:justify-between">
          <p>
            Preview website — built from public information. Some details
            may be wrong; tell us what to fix and we will correct it.
          </p>
          <p>Photos: Unsplash.</p>
        </div>
      </div>
    </footer>
  );
}
