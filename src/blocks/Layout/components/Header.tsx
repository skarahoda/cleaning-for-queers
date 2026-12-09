import { Link } from "@tanstack/react-router";
import Button from "../../../core/Button";
import ButtonLink from "../../../core/ButtonLink";
import Logo from "../../../core/Logo";
import MenuIcon from "../../../icons/menu.svg?react";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <>
      <header className="sticky top-0 z-10 shrink-0 bg-cream sm:border-b sm:border-line">
        <div className="flex h-18 items-center justify-between px-1 max-sm:min-[360px]:pr-3 max-sm:min-[360px]:pl-5 sm:h-22 sm:pr-[clamp(0.75rem,calc(6.5vw-1.85rem),4rem)] sm:pl-[clamp(0.75rem,calc(8.5vw-2.65rem),5rem)]">
          <Link to="/" aria-label="Cleaning for Queers home" activeOptions={{ exact: true }}>
            <span className="block sm:hidden">
              <Logo size="compact" />
            </span>
            <span className="-mx-4 hidden sm:block">
              <Logo />
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-[clamp(0.5rem,calc(4vw-1.1rem),2.5rem)] font-bold leading-[1.55] text-charcoal sm:flex"
          >
            <Link to="/about">About</Link>
            <Link to="/services">Services</Link>
            <ButtonLink to="/quote">Get a quote</ButtonLink>
          </nav>

          <div className="shrink-0 sm:hidden">
            <Button
              variant="outline"
              size="icon"
              aria-label="Open menu"
              aria-haspopup="dialog"
              aria-controls="mobile-menu"
              commandfor="mobile-menu"
              command="show-modal"
            >
              <MenuIcon aria-hidden="true" focusable="false" />
            </Button>
          </div>
        </div>
      </header>

      <MobileMenu />
    </>
  );
}
