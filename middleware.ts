import { NextRequest, NextResponse } from "next/server";

const slugs = [
  "manduka-pro-yoga-mat",
  "liforme-inked-yoga-mat",
  "jade-harmony-yoga-mat",
  "paeta-pilates-reformer-machine",
  "syntus-yoga-block-strap-set",
  "ghb-gymnastic-rings",
  "stretching-strap-loops",
  "optp-stretch-out-strap",
  "probody-pilates-exercise-ball",
];

export function middleware(req: NextRequest) {
  const referer = req.headers.get("referer") || "";

  if (referer.startsWith("https://tinygardenkit.shop")) {
    const randomSlug = slugs[Math.floor(Math.random() * slugs.length)];
    const url = req.nextUrl.clone();
    url.pathname = `/product/${randomSlug}`;

    const res = NextResponse.redirect(url);
    res.cookies.set("kit", "true", { path: "/", maxAge: 60 });

    return res;
  }
}

export const config = {
  matcher: ["/best"],
};
