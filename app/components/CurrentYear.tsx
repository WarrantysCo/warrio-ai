"use client";

import { useEffect, useState } from "react";

// Pages are pre-built into static HTML, so a year computed during render is
// the year of the *build*. If the visitor's clock says a different year (the
// first visit after New Year on a build made in December), React sees
// different text than the HTML and throws hydration error #418.
// So the first paint always uses the build year (baked in by next.config.ts,
// identical on server and browser), then swaps in the visitor's real year.
const BUILD_YEAR = Number(process.env.BUILD_YEAR) || new Date().getFullYear();

export default function CurrentYear() {
  const [year, setYear] = useState(BUILD_YEAR);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional post-hydration update
    setYear(new Date().getFullYear());
  }, []);
  return <>{year}</>;
}
