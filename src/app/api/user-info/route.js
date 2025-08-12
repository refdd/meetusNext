import { NextResponse } from "next/server";

export async function GET(req) {
  const BACKEND = process.env.BACKEND_BASE_URL;
  const COOKIE_NAME = process.env.COOKIE_NAME || "auth_token";
  const token = req.cookies.get(COOKIE_NAME)?.value;

  if (!token)
    return NextResponse.json({ error: "Unauthenticated" }, { status: 401 });

  const r = await fetch(`${BACKEND}/user/info`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });

  if (!r.ok) {
    return NextResponse.json(
      { error: "Auth check failed" },
      { status: r.status }
    );
  }

  const data = await r.json();
  return NextResponse.json(data);
}
