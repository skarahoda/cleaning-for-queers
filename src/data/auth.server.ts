import "@tanstack/react-start/server-only";
import { redirect } from "@tanstack/react-router";
import { createServerClient } from "@supabase/ssr";
import {
  getCookies,
  setCookie,
  setResponseHeader,
  setResponseHeaders,
} from "@tanstack/react-start/server";

export function getAuthClient() {
  setResponseHeader("Cache-Control", "private, no-store");
  setResponseHeader("X-Robots-Tag", "noindex");

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return;

  return createServerClient(url, key, {
    cookies: {
      getAll: () => Object.entries(getCookies()).map(([name, value]) => ({ name, value })),
      setAll(cookies, headers) {
        for (const { name, value, options } of cookies) {
          setCookie(name, value, options);
        }
        setResponseHeaders(new Headers(headers));
      },
    },
    cookieOptions: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    },
  });
}

export async function hasSession() {
  const supabase = getAuthClient();
  const result = await supabase?.auth.getUser();
  const user = result?.data.user;
  return Boolean(user && !user.is_anonymous);
}

export async function verifySession() {
  if (!(await hasSession())) throw redirect({ to: "/", replace: true });
}
