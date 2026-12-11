import { useNavigate } from "@tanstack/react-router";
import { useActionState, useState } from "react";
import { Button, FieldError, Input } from "#core";
import { signIn } from "#data";
import { text } from "#theme";

export function SignInPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [error, submit, pending] = useActionState(
    async (_error: string | null, formData: FormData) => {
      try {
        const error = await signIn({ data: formData });
        if (error) return error;

        await navigate({ to: "/quote-requests", replace: true });
        return null;
      } catch {
        return "Couldn’t sign in. Try again.";
      }
    },
    null,
  );

  return (
    <main className="grow bg-cream px-5 py-10 text-forest sm:py-20">
      <div className="mx-auto grid max-w-sm gap-6">
        <h1 className={text({ variant: "display-l" })}>Sign in</h1>

        <form action={submit} className="grid gap-4">
          <fieldset disabled={pending} className="grid min-w-0 gap-4">
            <label className="grid gap-2 text-sm font-bold text-charcoal">
              Email
              <Input
                name="email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.currentTarget.value)}
                required
              />
            </label>
            <label className="grid gap-2 text-sm font-bold text-charcoal">
              Password
              <Input name="password" type="password" autoComplete="current-password" required />
            </label>
          </fieldset>
          {error && <FieldError>{error}</FieldError>}
          <div>
            <Button type="submit" disabled={pending}>
              {pending ? "Signing in…" : "Sign in"}
            </Button>
          </div>
        </form>
      </div>
    </main>
  );
}
