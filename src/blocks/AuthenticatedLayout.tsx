import { Link, useNavigate } from "@tanstack/react-router";
import { useActionState, type ReactNode } from "react";
import { Button, FieldError } from "#core";
import { signOut } from "#data";

export function AuthenticatedLayout({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [error, submit, pending] = useActionState(async () => {
    try {
      const error = await signOut();
      if (error) return error;

      await navigate({ to: "/", replace: true });
      return null;
    } catch {
      return "Couldn’t sign out. Try again.";
    }
  }, null);

  return (
    <>
      <header className="sticky top-0 z-20 shrink-0 border-b border-line bg-cream px-5 py-3 text-forest sm:px-[clamp(1.25rem,4.45vw,4rem)]">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
          <nav aria-label="Staff navigation">
            <Link
              to="/quote-requests"
              className="font-bold underline-offset-4 hover:underline focus-visible:underline aria-[current=page]:underline"
            >
              Quote requests
            </Link>
          </nav>

          <form action={submit}>
            <Button type="submit" variant="outline" disabled={pending}>
              {pending ? "Signing out…" : "Sign out"}
            </Button>
          </form>
        </div>
        {error && (
          <div className="mt-2 text-right">
            <FieldError>{error}</FieldError>
          </div>
        )}
      </header>
      {children}
    </>
  );
}
