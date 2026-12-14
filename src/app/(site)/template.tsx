import { ViewTransition } from "react";

// A template starts again on every navigation (a layout does not), so the old
// page leaves and the new one comes in as a soft crossfade. See `page-fade`
// in globals.css. The admin (/keystatic) has its own layout and is not here.
export default function Template({ children }: { children: React.ReactNode }) {
  return <ViewTransition default="page-fade">{children}</ViewTransition>;
}
