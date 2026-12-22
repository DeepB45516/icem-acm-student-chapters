"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";

export default function SiteShell({ children, footer }) {
  const pathname = usePathname();
  if (pathname?.replace(/\/$/, "") === "/dashboard") return children;

  return (
    <>
      <Navbar />
      <main className="site-main">{children}</main>
      {footer}
    </>
  );
}
