import { draftMode } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { canPreview, safePath } from "@/lib/preview";

// Turns the draft preview on and goes to the page. The admin's Preview button
// leads here: /api/preview/enable?to=/work/<slug>
export async function GET(request: NextRequest) {
  if (!(await canPreview())) {
    return new NextResponse("The preview is only for the owner of the site.", {
      status: 401,
    });
  }
  const to = safePath(request.nextUrl.searchParams.get("to"), "/work/");
  (await draftMode()).enable();
  return NextResponse.redirect(new URL(to, request.url));
}
