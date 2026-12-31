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

export default function Footer() {
  return (
    <footer className="theme-locked bg-ink-900 text-primary-100">
      <Container className="py-16">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-10">
          <div className="flex max-w-[340px] flex-col gap-4">
            <Logo variant="dark" />
            <p className="text-sm leading-[22px] text-ink-200/90">{SITE.description}</p>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-10 sm:grid-cols-3 lg:gap-16">
            <div>
              <p className="text-[13px] font-bold text-white">Pages</p>
              <ul className="mt-4 flex flex-col gap-3">
                {FOOTER_PAGE_LINKS.map((link) => (
                  <li key={link.href}>
                    <SmartLink
                      href={link.href}
                      className="text-sm text-ink-100 transition-colors hover:text-white"
                    >
                      {link.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[13px] font-bold text-white">Services</p>
              <ul className="mt-4 flex flex-col gap-3">
                {FOOTER_SERVICES.map((service) => (
                  <li key={service.href}>
                    <span className="text-sm text-ink-100">{service.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <p className="text-[13px] font-bold text-white">Get in touch</p>
              <ul className="mt-4 flex flex-col gap-3 text-sm text-ink-100">
                <li>
                  <a href={`mailto:${SITE.email}`} className="transition-colors hover:text-white">
                    {SITE.email}
                  </a>
                </li>
                <li>{SITE.locations}</li>
              </ul>
              <div className="mt-[18px] flex items-center gap-2.5">
                {SOCIAL_LINKS.map((label) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="flex size-9 items-center justify-center rounded-full border border-ink-700 text-xs font-bold text-white transition-colors hover:border-primary-400 hover:text-primary-300"
                  >
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-3 py-5 text-[13px] text-ink-200 sm:flex-row">
          <p>© 2026 Krushna Web Works. All rights reserved.</p>
          <p>{SITE.footerNote}</p>
          <p className="flex items-center gap-3">
            <a href="#" className="hover:text-white">
              Privacy
            </a>
            <span>·</span>
            <a href="#" className="hover:text-white">
              Terms
            </a>
          </p>
        </Container>
      </div>
    </footer>
  );
}
