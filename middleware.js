// middleware.js
import { NextResponse } from "next/server";

const COOKIE_NAME = process.env.COOKIE_NAME || "auth_token";

// Define your public routes (routes that don't require authentication)
const PUBLIC_ROUTES = ["/"];

// Define your protected routes (routes that require authentication)
const PROTECTED_ROUTES = ["/dashboard"]; // Add all your protected routes here

export function middleware(req) {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  const { pathname } = req.nextUrl;

  const isPublicRoute = PUBLIC_ROUTES.includes(pathname);
  const isProtectedRoute = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route)
  );
  const isAuthenticated = !!token;

  // If user is authenticated and trying to access a public route (like login page)
  // redirect them to dashboard
  if (isPublicRoute && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // If user is not authenticated and trying to access a protected route
  // redirect them to home/login page
  if (isProtectedRoute && !isAuthenticated) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  // For any other routes not explicitly defined as public or protected,
  // you might want to treat them as protected by default
  if (!isPublicRoute && !isProtectedRoute && !isAuthenticated) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - assets (your static assets)
     * - Any files with extensions (like .js, .css, .png, etc.)
     */
    "/((?!api|_next/static|_next/image|favicon.ico|assets|.*\\..*).*)",
  ],
};
