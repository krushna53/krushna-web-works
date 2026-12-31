"use client";

import { usePathname } from "next/navigation";
import Container from "@/components/ui/Container";
import Logo from "@/components/layout/Logo";
import SmartLink from "@/components/ui/SmartLink";
import { FOOTER_PAGE_LINKS } from "@/data/nav";
import { SITE } from "@/data/site";

const FOOTER_SERVICES = [
  { label: "Drupal Development", href: "/services/drupal-development" },
  { label: "React & Gatsby", href: "/services/front-end-development" },
  { label: "CiviCRM Services", href: "/services/civicrm-services" },
  { label: "Support & Maintenance", href: "/services/support-maintenance" },
];

const SOCIAL_LINKS = ["in", "X", "GH", "YT"];

const HEADING = "text-[13px] leading-4 font-bold tracking-[1.4px] text-white uppercase";
const LIST = "flex flex-col gap-3 pt-[18px] text-sm leading-[17px] text-ink-100";

export default function Footer() {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <footer className="theme-locked bg-ink-900">
      <Container>
        <div className="grid grid-cols-2 gap-10 pt-16 pb-12 sm:grid-cols-3 lg:flex lg:min-h-[308px] lg:justify-between">
          <div className="col-span-2 max-w-[340px] sm:col-span-3">
            <Logo variant="dark" />
            <p className="pt-[18px] text-sm leading-[22.4px] text-ink-200">
              {SITE.description}
            </p>
          </div>

          <div>
            <p className={HEADING}>Pages</p>
            <ul className={LIST}>
              {FOOTER_PAGE_LINKS.map((link) => (
                <li key={link.href}>
                  <SmartLink
                    href={link.href}
                    className={
                      isActive(link.href)
                        ? "font-bold text-primary-500"
                        : "transition-colors hover:text-white"
                    }
                  >
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={HEADING}>Services</p>
            <ul className={LIST}>
              {FOOTER_SERVICES.map((service) => (
                <li key={service.href}>
                  <SmartLink
                    href={service.href}
                    className="transition-colors hover:text-white"
                  >
                    {service.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 sm:col-span-1">
            <p className={HEADING}>Get in touch</p>
            <ul className={LIST}>
              <li>
                <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-white">
                  {SITE.email}
                </a>
              </li>
              <li>{SITE.locations}</li>
            </ul>
            <div className="flex gap-2.5 pt-[22px]">
              {SOCIAL_LINKS.map((label) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="flex size-9 items-center justify-center rounded-full border border-[#2f4a66] text-xs font-bold text-white transition-colors hover:border-primary-400 hover:text-primary-300"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#24405c] py-6 text-center text-[13px] leading-4 text-ink-300 sm:flex-row">
          <p>© 2026 Krushna Web Works. All rights reserved.</p>
          <p>{SITE.footerNote}</p>
          <p>
            <a href="#" className="hover:text-white">
              Privacy
            </a>
            {" · "}
            <a href="#" className="hover:text-white">
              Terms
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
