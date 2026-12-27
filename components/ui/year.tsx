"use client";

import { useEffect, useState } from "react";

/** The page is built ahead of time, so the year is brought up to date in the browser. */
export function Year({ built }: { built: number }) {
  const [year, setYear] = useState(built);
  useEffect(() => setYear(new Date().getFullYear()), []);
  return year;
}
