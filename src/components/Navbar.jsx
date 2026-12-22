"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Instagram, Mail, Menu, Phone, X } from "lucide-react";
import { asset } from "./siteAssets";
import { signOutOfPortal } from "../auth/portalAuth";
import { useSiteSession } from "./useSiteSession";

const pages = [
  ["/", "Home"],
  ["/about/", "About"],
  ["/committee/", "Committee"],
  ["/events/", "Events"],
  ["/calendar/", "Academic Calendar"],
  ["/achievements/", "Achievements"],
  ["/membership/", "Membership"],
  ["/contact/", "Contact"],
];

function BrandLogos({ drawer = false }) {
  return (
    <div className={drawer ? "drawer-logos" : "logo-lockup"}>
      <img src={asset("indira-college-logo.png")} alt="Indira College of Engineering & Management" className={drawer ? "drawer-logo-img" : "logo-img college-logo"} />
      <span className={drawer ? "drawer-logo-divider" : "logo-divider"} />
      <img src={asset("acm-icem-logo.png")} alt="ICEM ACM Student Chapter" className={drawer ? "drawer-logo-img" : "logo-img chapter-logo"} />
    </div>
  );
}

export default function Navbar() {
  const path = usePathname();
  const router = useRouter();
  const isDashboard = path.replace(/\/$/, "") === "/dashboard";
  const [isOpen, setIsOpen] = useState(false);
  const [signOutError, setSignOutError] = useState("");
  const user = useSiteSession();
  const menu = useRef(null);
  const close = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    close.current?.focus();

    function handleEscape(event) {
      if (event.key === "Escape") {
        setIsOpen(false);
        menu.current?.focus();
      }
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen]);

  async function handleSignOut() {
    setSignOutError("");
    try {
      await signOutOfPortal();
      setIsOpen(false);
      if (!isDashboard) router.push("/login/");
    } catch (error) {
      setSignOutError(error.message);
    }
  }

  function renderLink(href, label, className) {
    const active = path.replace(/\/$/, "") === href.replace(/\/$/, "");
    return (
      <li key={href} className={className}>
        <Link href={href} className={active ? "active" : undefined} aria-current={active ? "page" : undefined} onClick={() => setIsOpen(false)}>
          {label}
        </Link>
      </li>
    );
  }

  return (
    <div className="site-nav-pinned">
      <div className="topbar">
        <div className="wrap">
          <div className="topbar-left">
            <span><Phone size={14} aria-hidden="true" /> <b>Chapter Desk:</b> <a href="tel:+919881383933">+91 98813 83933</a></span>
            <span><Phone size={14} aria-hidden="true" /> <b>Student Coordinator:</b> <a href="tel:+917700024760">+91 7700 024 760</a></span>
            <span><Mail size={14} aria-hidden="true" /> <a href="mailto:acmstudentchapter@indiraicem.ac.in"><b>acmstudentchapter</b>@indiraicem.ac.in</a></span>
          </div>
          <div className="topbar-social">
            <a href="https://www.instagram.com/icem_acm?utm_source=qr&stkn=MWUxZTY0eWVjN3VtNg==" target="_blank" rel="noopener" aria-label="Instagram"><Instagram size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="wrap">
          <Link href="/" className="logo" aria-label="ICEM ACM Student Chapter homepage">
            <BrandLogos />
            <div className="logo-text">
              <span className="logo-title">ICEM ACM <span className="logo-highlight">Student Chapter</span></span>
              <small className="logo-subtitle">Dept. of AI &amp; Data Science • Indira ICEM</small>
            </div>
          </Link>
          {isDashboard ? (
            <div className="portal-site-actions">
              <Link href="/" className="btn btn-outline btn-sm">Public Site</Link>
              <button type="button" className="btn btn-coral btn-sm" onClick={handleSignOut}>Sign Out</button>
            </div>
          ) : (
            <>
              <div className={`nav-backdrop${isOpen ? " open" : ""}`} onClick={() => setIsOpen(false)} aria-hidden="true" />
              <nav id="site-navigation" className={isOpen ? "open" : undefined} aria-label="Primary navigation">
                <div className="nav-drawer-header">
                  <div className="drawer-brand">
                    <BrandLogos drawer />
                    <div className="drawer-brand-text">
                      <span className="drawer-title">ICEM ACM Chapter</span>
                      <span className="drawer-sub">Indira College • AI &amp; DS</span>
                    </div>
                  </div>
                  <button type="button" className="nav-close" ref={close} onClick={() => { setIsOpen(false); menu.current?.focus(); }} aria-label="Close menu"><X size={22} /></button>
                </div>
                <ul>
                  {pages.map(([href, label]) => renderLink(href, label))}
                  {user
                    ? renderLink("/dashboard/", "Dashboard", "mobile-only-nav")
                    : renderLink("/login/", "Sign In", "mobile-only-nav")}
                </ul>
                <div className="drawer-footer-actions">
                  {user ? (
                    <>
                      <Link href="/dashboard/" className="btn btn-blue btn-sm" onClick={() => setIsOpen(false)}>My Dashboard</Link>
                      <button type="button" className="btn btn-outline btn-sm" onClick={handleSignOut}>Sign Out</button>
                    </>
                  ) : (
                    <Link href="/membership/" className="btn btn-coral btn-sm" onClick={() => setIsOpen(false)}>Become a Member</Link>
                  )}
                </div>
              </nav>
              <div className="header-cta">
                {user ? (
                  <div className="user-header-actions active">
                    <span className="user-greeting">Hi, <b>{(user.name || "Member").split(" ")[0]}</b></span>
                    <Link href="/dashboard/" className="btn btn-coral">My Dashboard</Link>
                    <button type="button" className="btn btn-outline" onClick={handleSignOut}>Sign Out</button>
                  </div>
                ) : (
                  <div className="guest-header-actions">
                    <Link href="/login/" className="btn btn-outline">Sign In</Link>
                    <Link href="/membership/" className="btn btn-coral">Become a Member</Link>
                  </div>
                )}
                <button type="button" className="menu-toggle" ref={menu} onClick={() => setIsOpen(!isOpen)} aria-label="Open menu" aria-expanded={isOpen} aria-controls="site-navigation"><Menu size={24} /></button>
              </div>
            </>
          )}
        </div>
      </header>
      {signOutError && <p className="wrap" role="alert">{signOutError}</p>}
    </div>
  );
}
