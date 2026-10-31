"use client";

import { useEffect, useState } from "react";
import { m } from "framer-motion";
import { EASE_OUT_EXPO } from "@/lib/motion";

// False only for the very first document render: the landing page paints
// instantly (good for LCP), later client-side navigations get a soft entrance.
let hasNavigated = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const [shouldAnimate] = useState(() => hasNavigated);

  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <m.div
      initial={shouldAnimate ? { opacity: 0, y: 16 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
    >
      {children}
    </m.div>
  );
}
