import Image from "next/image";
import Link from "next/link";
import { Clock3, MapPin, Phone } from "lucide-react";
import { siteData } from "@/lib/site-data";
import { SocialIcons } from "./SocialIcons";

export function Footer() {
  return (
    <footer className="mt-20 bg-[var(--atl-navy)] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Image
            src={siteData.assets.logoLight}
            alt="ATL Enterprise Ltd light logo"
            width={170}
            height={46}
            className="mb-4"
          />
          <p className="text-sm leading-7 text-slate-200">
            Trusted courier support from Banbury with dedicated same-day, next-day,
            and specialist delivery services across the UK and Europe.
          </p>
          <div className="mt-5">
            <SocialIcons links={siteData.socials} />
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
          <ul className="space-y-2 text-sm text-slate-200">
            {siteData.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors duration-300 hover:text-[var(--atl-orange)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold">Contact</h3>
          <ul className="space-y-3 text-sm text-slate-200">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--atl-orange)]" />
              <span>{siteData.company.address}</span>
            </li>
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--atl-orange)]" />
              <div className="space-y-1">
                <a
                  href={siteData.company.phones.primaryHref}
                  className="block transition-colors duration-300 hover:text-[var(--atl-orange)]"
                >
                  {siteData.company.phones.primaryDisplay}
                </a>
                <a
                  href={siteData.company.phones.secondaryHref}
                  className="block transition-colors duration-300 hover:text-[var(--atl-orange)]"
                >
                  {siteData.company.phones.secondaryDisplay}
                </a>
              </div>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-semibold">Opening Hours</h3>
          <div className="flex items-start gap-2 text-sm text-slate-200">
            <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--atl-orange)]" />
            <p>{siteData.company.hours}</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 text-xs text-slate-300 sm:px-6 lg:px-8">
          <p>
            Copyright © {new Date().getFullYear()} ATL Enterprise Ltd. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
