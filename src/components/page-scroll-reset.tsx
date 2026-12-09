"use client";

import { useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function PageScrollReset() {
  const pathname = usePathname();
  const previousPath = useRef(pathname);

  useLayoutEffect(() => {
    if (previousPath.current !== pathname && !window.location.hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    previousPath.current = pathname;
  }, [pathname]);

  return null;
}
