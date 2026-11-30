import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// SEO (30 Nov 2026): legacy spam URLs from the old WordPress years look like
// https://www.wizards.co.in/?items%2FU110400640%2F (hundreds of thousands in
// Search Console). They rendered the homepage with 200 + canonical. Answer them
// with 410 Gone so Google drops them faster. Runs on "/" only; normal home
// visits and tracking params (utm_*, gclid, fbclid) are untouched.
export function proxy(request: NextRequest) {
    for (const key of request.nextUrl.searchParams.keys()) {
        if (/^items[/\\]/i.test(key)) {
            return new NextResponse("Gone", {
                status: 410,
                headers: { "X-Robots-Tag": "noindex", "Content-Type": "text/plain; charset=utf-8" },
            });
        }
    }
    return NextResponse.next();
}

export const config = {
    matcher: "/",
};
