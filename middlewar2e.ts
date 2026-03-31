// import { createServerClient } from "@supabase/ssr"
// import { NextResponse, type NextRequest } from "next/server"

// export async function middleware(request: NextRequest) {
//   let supabaseResponse = NextResponse.next({
//     request,
//   })

//   const supabase = createServerClient(
//     process.env.NEXT_PUBLIC_SUPABASE_URL!,
//     process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
//     {
//       cookies: {
//         getAll() {
//           return request.cookies.getAll()
//         },
//         setAll(cookiesToSet) {
//           cookiesToSet.forEach(({ name, value, options }) => request.cookies.set(name, value))
//           supabaseResponse = NextResponse.next({
//             request,
//           })
//           cookiesToSet.forEach(({ name, value, options }) => supabaseResponse.cookies.set(name, value, options))
//         },
//       },
//     },
//   )

//   const {
//     data: { user },
//   } = await supabase.auth.getUser()

//   // Protect routes
//   if (!user && !request.nextUrl.pathname.startsWith("/login")) {
//     const url = request.nextUrl.clone()
//     url.pathname = "/login"
//     return NextResponse.redirect(url)
//   }

//   if (user && request.nextUrl.pathname === "/login") {
//     const url = request.nextUrl.clone()
//     url.pathname = "/"
//     return NextResponse.redirect(url)
//   }

//   return supabaseResponse
// }

// export const config = {
//   matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
// }
import { NextResponse, type NextRequest } from "next/server";

const PUBLIC_PATHS = ["/auth", "/"];
const DEFAULT_PRIVATE_REDIRECT = "/dashboard";
const AUTH_COOKIE = "access_token";

const isPublicPath = (pathname: string) =>
  PUBLIC_PATHS.some((route) => pathname === route || pathname.startsWith(`${route}/`));

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const hasToken = Boolean(request.cookies.get(AUTH_COOKIE)?.value);
  const isPublic = isPublicPath(pathname);

  if (!hasToken && !isPublic) {
    const url = request.nextUrl.clone();
    url.pathname = "/auth";
    return NextResponse.redirect(url);
  }

  if (hasToken && isPublic) {
    const url = request.nextUrl.clone();
    url.pathname = DEFAULT_PRIVATE_REDIRECT;
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
};
