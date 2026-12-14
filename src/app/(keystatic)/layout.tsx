// Root layout of the admin panel: no header, footer or site background.
import type { Metadata } from "next";
import KeystaticApp from "./keystatic/keystatic";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout() {
  return (
    <html lang="en">
      <body>
        <KeystaticApp />
      </body>
    </html>
  );
}
