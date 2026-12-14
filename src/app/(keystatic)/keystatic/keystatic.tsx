"use client";

import { makePage } from "@keystatic/next/ui/app";
import { useLayoutEffect } from "react";
import config from "../../../../keystatic.config";

const Keystatic = makePage(config);

// The site uses a trailing slash on every address, and Keystatic does not
// read it: /keystatic/setup/ is "Not found" for it, /keystatic/setup is not.
// Before Keystatic reads the address, the slash at the end is taken off in
// the address bar (this runs before its own effects do).
export default function KeystaticApp() {
  useLayoutEffect(() => {
    const { pathname, search, hash } = window.location;
    if (pathname.length > "/keystatic/".length && pathname.endsWith("/")) {
      window.history.replaceState(
        window.history.state,
        "",
        pathname.slice(0, -1) + search + hash,
      );
    }
  }, []);
  return <Keystatic />;
}
