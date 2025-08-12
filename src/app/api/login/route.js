import { NextResponse } from "next/server";

export async function POST(req) {
  const { email, password } = await req.json();
  const BACKEND = process.env.BACKEND_BASE_URL;
  const COOKIE_NAME = process.env.COOKIE_NAME || "auth_token";
  const COOKIE_MAX_AGE = Number(process.env.COOKIE_MAX_AGE || 3600);

  const r = await fetch(`${BACKEND}/yeshtery/token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password, isEmployee: true }),
  });

  if (!r.ok) {
    const err = await r.json().catch(() => ({}));
    return NextResponse.json(
      { error: err?.error || "Login failed" },
      { status: r.status }
    );
  }

  const data = await r.json();
  const token = data?.token;
  if (!token) {
    return NextResponse.json({ error: "Token missing" }, { status: 500 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: COOKIE_MAX_AGE,
    path: "/",
  });
  return res;
}
