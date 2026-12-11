import { redirect } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { getAuthClient } from "./auth.server";

const credentials = z
  .instanceof(FormData)
  .transform((form) => ({ email: form.get("email"), password: form.get("password") }))
  .pipe(z.object({ email: z.string().trim().pipe(z.email()), password: z.string().min(1) }));

export const signIn = createServerFn({ method: "POST" })
  .validator(credentials)
  .handler(async ({ data }) => {
    const supabase = getAuthClient();
    if (!supabase) return "Sign-in is temporarily unavailable.";

    const { error } = await supabase.auth.signInWithPassword(data);
    if (!error) return null;
    if (error.status === 429) return "Too many sign-in attempts. Try again in a few minutes.";
    if (error.status && error.status >= 500) return "Sign-in is temporarily unavailable.";
    return "Couldn’t sign in. Check your email and password and try again.";
  });

export const requireSession = createServerFn({ method: "GET" }).handler(async () => {
  const supabase = getAuthClient();
  const result = await supabase?.auth.getUser();
  const user = result?.data.user;
  if (!user || user.is_anonymous) throw redirect({ to: "/", replace: true });
});

export const signOut = createServerFn({ method: "POST" }).handler(async () => {
  const supabase = getAuthClient();
  if (!supabase) return "Couldn’t sign out. Try again.";

  const { error } = await supabase.auth.signOut({ scope: "local" });
  return error ? "Couldn’t sign out. Try again." : null;
});
