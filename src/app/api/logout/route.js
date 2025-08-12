import { NextResponse } from "next/server";

export async function POST() {
  const COOKIE_NAME = process.env.COOKIE_NAME || "auth_token";
  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, "", { httpOnly: true, maxAge: 0, path: "/" });
  return res;
}
