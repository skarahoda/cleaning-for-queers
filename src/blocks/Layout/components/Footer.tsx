import { Link } from "@tanstack/react-router";
import Logo from "../../../core/Logo";
import { text } from "../../../theme/text";
import { facebookUrl, instagramUrl } from "./social-links";

const exploreLinks = [
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Get a quote", to: "/quote" },
] as const;
const email = "hello@cleaningforqueers.ca";
const linkStyle = "hover:underline focus-visible:underline";

export default function Footer() {
  return (
    <footer className="mt-auto flex flex-col gap-8 bg-forest px-5 pt-12 pb-8 text-mint sm:gap-12 sm:px-[clamp(1.25rem,4.45vw,4rem)] sm:pt-18 sm:pb-10">
      <div className="flex flex-col items-start justify-between gap-7 sm:flex-row sm:flex-wrap">
        <div className="flex flex-col items-start gap-4">
          <Logo theme="dark" inset="flush" />
          <p className={text({ variant: "body-m", className: "max-w-[340px] sm:max-w-[360px]" })}>
            Judgement-free home cleaning for queer and trans folks in Toronto.
          </p>
        </div>

        <div className="flex max-w-full items-start gap-[clamp(1rem,calc(100vw-342px),3rem)] sm:gap-[clamp(2rem,5.56vw,5rem)]">
          <nav aria-labelledby="footer-explore" className="flex shrink-0 flex-col gap-3">
            <h2 id="footer-explore" className={text({ variant: "label-caps" })}>
              Explore
            </h2>
            <ul
              className={text({ variant: "body-m", className: "flex flex-col gap-3 text-cream" })}
            >
              {exploreLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link className={linkStyle} to={to}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <section aria-labelledby="footer-contact" className="flex min-w-0 flex-col gap-3">
            <h2 id="footer-contact" className={text({ variant: "label-caps" })}>
              Contact
            </h2>
            <ul
              className={text({ variant: "body-m", className: "flex flex-col gap-3 text-cream" })}
            >
              <li>
                <a className={`${linkStyle} wrap-anywhere`} href={`mailto:${email}`}>
                  {email}
                </a>
              </li>
              <li>
                <a className={linkStyle} href={instagramUrl} target="_blank" rel="noopener">
                  Instagram
                </a>
              </li>
              <li>
                <a className={linkStyle} href={facebookUrl} target="_blank" rel="noopener">
                  Facebook
                </a>
              </li>
            </ul>
          </section>
        </div>
      </div>

      <div className="h-px bg-mint/30" />

      <p className="text-sm leading-[1.5]">
        © 2026 Cleaning for Queers · Toronto, Ontario · Pronouns always respected
      </p>
    </footer>
  );
}
