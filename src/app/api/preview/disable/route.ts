import { draftMode } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { safePath } from "@/lib/preview";

// Turns the draft preview off ("Exit preview") and goes back to the list.
export async function GET(request: NextRequest) {
  (await draftMode()).disable();
  const to = safePath(request.nextUrl.searchParams.get("to"), "/work/");
  return NextResponse.redirect(new URL(to, request.url));
}
