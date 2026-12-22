"use client";

import Link from "next/link";
import { isVisitorSession } from "./siteSession";
import { useSiteSession } from "./useSiteSession";

export default function DashboardLink({ children, allowVisitors = true, showTextWhenSignedOut = false, ...props }) {
  const session = useSiteSession();
  if (!session || (!allowVisitors && isVisitorSession(session))) {
    return showTextWhenSignedOut ? children : null;
  }

  return <Link {...props} href="/dashboard/">{children}</Link>;
}
