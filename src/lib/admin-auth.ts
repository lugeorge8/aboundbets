import { cookies } from "next/headers";

const ADMIN_COOKIE = "aboundbets_admin";

export async function isAdminAuthed() {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_COOKIE)?.value === "1";
}

export async function setAdminAuthed() {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE, "1", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    // short-ish session; can be changed later
    maxAge: 60 * 60 * 12,
  });
}

export async function clearAdminAuthed() {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE);
}
