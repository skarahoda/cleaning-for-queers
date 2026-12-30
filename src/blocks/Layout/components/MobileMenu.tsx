import { Link } from "@tanstack/react-router";
import { useRef, type MouseEvent } from "react";
import { Button, ButtonLink, Logo } from "#core";
import { Dot as DotIcon, Spiral, X as XIcon } from "#icons";
import { text } from "#theme";
import { facebookUrl, instagramUrl } from "./social-links";

const links = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/quote", label: "Get a quote" },
] as const;

export function MobileMenu() {
  const dialog = useRef<HTMLDialogElement>(null);

  function handleToggle() {
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  }

  function closeMenu(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.button === 0 &&
      !event.altKey &&
      !event.ctrlKey &&
      !event.metaKey &&
      !event.shiftKey
    ) {
      dialog.current?.close();
    }
  }

  return (
    <dialog
      ref={dialog}
      onToggle={handleToggle}
      id="mobile-menu"
      aria-label="Mobile menu"
      tabIndex={-1}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none translate-y-3 overflow-x-hidden overflow-y-auto overscroll-contain bg-forest text-mint opacity-0 outline-none transition-[opacity,translate,display,overlay] duration-300 ease-out transition-discrete open:translate-y-0 open:opacity-100 starting:open:translate-y-3 starting:open:opacity-0 motion-reduce:transition-none"
    >
      <div className="relative isolate min-h-full overflow-clip pb-10">
        <div
          className="menu-spiral pointer-events-none absolute top-[440px] left-[120px] -z-10 opacity-6"
          aria-hidden="true"
        >
          <Spiral focusable="false" />
        </div>

        <div className="flex h-18 items-center justify-between px-1 min-[360px]:pr-3 min-[360px]:pl-5">
          <Link
            to="/"
            aria-label="Cleaning for Queers home"
            activeOptions={{ exact: true }}
            onClick={closeMenu}
          >
            <Logo size="compact" theme="dark" />
          </Link>
          <div className="shrink-0">
            <Button
              variant="outline-on-dark"
              size="icon"
              aria-label="Close menu"
              commandfor="mobile-menu"
              command="close"
            >
              <XIcon aria-hidden="true" focusable="false" />
            </Button>
          </div>
        </div>

        <nav aria-label="Main navigation" className="px-5 pt-10">
          {links.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              activeOptions={{ exact: true, includeSearch: false }}
              onClick={closeMenu}
              className={text({
                variant: "display-l",
                className: "group flex items-center justify-between border-b border-mint py-5",
              })}
            >
              {label}
              <DotIcon
                aria-hidden="true"
                focusable="false"
                className="invisible group-aria-[current=page]:visible"
              />
            </Link>
          ))}
        </nav>

        <div className="grid gap-4 px-5 pt-10 text-cream">
          <ButtonLink variant="accent" to="/quote" onClick={closeMenu}>
            Get a quote
          </ButtonLink>
          <a href="mailto:hello@cleaningforqueers.ca" className="w-fit leading-[1.55]">
            hello@cleaningforqueers.ca
          </a>
          <p className="leading-[1.55]">
            <a href={instagramUrl} target="_blank" rel="noopener" className="hover:underline">
              Instagram
            </a>
            <span aria-hidden="true"> · </span>
            <a href={facebookUrl} target="_blank" rel="noopener" className="hover:underline">
              Facebook
            </a>
          </p>
        </div>
      </div>
    </dialog>
  );
}
