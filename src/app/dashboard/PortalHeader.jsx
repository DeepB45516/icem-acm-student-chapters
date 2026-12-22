import Link from "next/link";
import { asset } from "@/components/siteAssets";
import { ExtraDirectoryLinks } from "./PortalContent";

export default function PortalHeader({ portal: p }) {
  return (
    <>
<div className="site-nav-pinned">

<div className="topbar">
<div className="wrap">
<div className="topbar-left">
<span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: "-2px", marginRight: "4px" }}><line x1="2" y1="22" x2="22" y2="22"></line><line x1="6" y1="18" x2="6" y2="11"></line><line x1="10" y1="18" x2="10" y2="11"></line><line x1="14" y1="18" x2="14" y2="11"></line><line x1="18" y1="18" x2="18" y2="11"></line><polygon points="12 2 20 7 4 7"></polygon></svg><span className="topbar-full-text"><b>Dept. of AI &amp; Data Science:</b> ICEM ACM Student Chapter</span><span className="topbar-mobile-text" style={{ display: "none" }}><b>AI &amp; DS:</b> ICEM ACM Chapter</span></span>
<span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ verticalAlign: "-1px" }}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path></svg> <b>Student Coordinator:</b> <a href="tel:+917700024760">+91 7700 024 760</a></span>
<span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ verticalAlign: "-1px" }}><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg> <a href="mailto:acmstudentchapter@indiraicem.ac.in"><b>acmstudentchapter</b>@indiraicem.ac.in</a></span>
</div>
<div className="topbar-social">
<a href="https://www.instagram.com/icem_acm?utm_source=qr&amp;stkn=MWUxZTY0eWVjN3VtNg==" target="_blank" rel="noopener" aria-label="Instagram" title="Instagram" style={{ display: "inline-flex", alignItems: "center" }}>
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
</a>
</div>
</div>
</div>

<header>
<div className="wrap">
<Link className="logo" href="/" aria-label="ICEM ACM Student Chapter Homepage">
<div className="logo-lockup">
<img className="logo-img college-logo" src={asset("indira-college-logo.png")} alt="Indira College of Engineering &amp; Management" title="Indira College of Engineering &amp; Management (ICEM)" />
<span className="logo-divider"></span>
<img className="logo-img chapter-logo" src={asset("acm-icem-logo.png")} alt="ACM ICEM Student Chapter" title="ICEM ACM Student Chapter" />
</div>
<div className="logo-text">
<span className="logo-title">ICEM ACM <span className="logo-highlight">Student Chapter</span></span>
<small className="logo-subtitle">Dept. of AI &amp; Data Science • Indira ICEM</small>
</div>
</Link>
<div className="header-cta">
<Link className="btn btn-outline btn-sm" href="/calendar/" title="View Department Academic Calendar" style={{ padding: "6px 12px", fontSize: "12.5px" }}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>Academic Calendar</Link>
<Link className="btn btn-outline btn-sm" href="/" title="Return to Public Website" style={{ padding: "6px 12px", fontSize: "12.5px" }}><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>Public Website</Link>
<button type="button" className="header-user-badge" id="userHeaderBadge" title={`${p.session.name} · My Profile & Member ID Card`} data-switch-tab="profile">
<span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg><b id="dashUserName">{p.session.name}</b></span>
<span className="role-pill" id="dashUserRole">{p.roleLabel}</span>
</button>
<button className="btn btn-coral btn-sm" type="button" id="dashLogoutBtn" style={{ padding: "6px 12px", fontSize: "12.5px" }}>Sign Out</button>
<button className="menu-toggle" id="menuToggle" aria-label="Open Chapter Portal Directory" type="button">☰</button>
</div>
</div>
</header>
<div className="portal-tabs-nav">
<div className="wrap">
<div className="portal-compact-bar">

<button className="portal-corner-trigger" type="button" id="btnOpenPortalSlider" aria-label="Open Chapter Portal Directory">
<span className="hamburger-3lines">
<span></span>
<span></span>
<span></span>
</span>
<span className="portal-trigger-label">Sections &amp; Directory</span>
</button>

<button type="button" className="portal-active-pill" id="portalActivePill" title="Click to view all chapter sections" aria-label="Current Section - Click to open directory">
<span className="portal-pill-prefix" style={{ color: "var(--muted)", fontWeight: "500" }}>Current Section:</span>
<b id="activeTabNameDisplay" style={{ color: "var(--blue)" }}>{p.title}</b>
<span className="portal-pill-arrow" style={{ fontSize: "10px", color: "var(--muted)", marginLeft: "3px" }}>▼</span>
</button>

<button hidden={!p.isPublisher} aria-pressed={p.tab === "webmaster"} className={"portal-tab topbar-webmaster-btn" + (p.tab === "webmaster" ? " active" : "")} type="button" data-tab="webmaster" id="topbarBtnWebmaster" style={{ display: "inline-flex", marginLeft: "auto", alignItems: "center", gap: "7px", background: "linear-gradient(135deg, rgba(245,158,11,0.18), rgba(245,158,11,0.08))", border: "1.5px solid #f59e0b", color: "#b45309", padding: "6px 14px", borderRadius: "20px", fontSize: "12px", fontWeight: "700", cursor: "pointer", transition: "all .15s ease" }}>
<span className="wm-btn-icon" style={{ color: "#d97706", display: "flex", alignItems: "center" }}>
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="m4.93 4.93 4.24 4.24"></path><path d="m14.83 9.17 4.24-4.24"></path><path d="m14.83 14.83 4.24 4.24"></path><path d="m9.17 14.83-4.24 4.24"></path></svg>
</span>
<span className="wm-btn-label-full">Public Website CMS</span>
<span className="wm-btn-label-mobile" style={{ display: "none" }}>CMS</span>
<span className="wm-btn-exclusive" style={{ fontSize: "9.5px", padding: "1px 6px", borderRadius: "8px", background: "#f59e0b", color: "#fff", fontWeight: "800", letterSpacing: ".03em" }}>EXCLUSIVE</span>
</button>
</div>
</div>
</div>
</div>
<dialog ref={p.drawer} aria-label="Portal directory" className="portal-slider-overlay" id="portalSliderOverlay">
<aside className="portal-slider-drawer" id="portalSliderDrawer" aria-label="Chapter Portal Navigation Drawer">

<div className="drawer-head">
<div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
<div className="drawer-logos" style={{ padding: "3px 6px", borderRadius: "8px", background: "rgba(255,255,255,0.12)", border: "1px solid rgba(255,255,255,0.2)" }}>
<img src={asset("indira-college-logo.png")} alt="Indira College" style={{ height: "32px", width: "auto", borderRadius: "4px", background: "#fff", padding: "2px" }} />
<span style={{ width: "1px", height: "24px", background: "rgba(255,255,255,0.25)", display: "inline-block", margin: "0 4px" }}></span>
<img src={asset("acm-icem-logo.png")} alt="ACM ICEM" style={{ height: "32px", width: "auto", borderRadius: "4px", background: "#fff", padding: "2px" }} />
</div>
<div>
<div style={{ fontFamily: "var(--heading)", fontWeight: "800", fontSize: "15px", letterSpacing: ".02em" }}>PORTAL DIRECTORY</div>
<div style={{ fontSize: "11px", color: "#9db4ff" }} id="drawerRoleIndicator">{p.isMember ? "Chapter Member Portal" : "Student Portal"}</div>
</div>
</div>
<button className="drawer-close-btn" type="button" id="btnClosePortalSlider" aria-label="Close portal directory">✕</button>
</div>

<div className="drawer-search-box">
<input className="drawer-search-input" aria-label="Search portal sections" type="text" id="drawerSearchInput" placeholder="Search sections, bylaws, ledger, tools..." name="drawerSearchInput" />
</div>

<div className="drawer-sections" id="drawerSectionsContainer">

<div hidden={!p.showTier([["overview", "Dashboard Overview Home"], ["notices", "Notices & Circulars 0"], ["officers", "Office Bearers Directory Council"]])} className="drawer-tier-group" data-tier-block="1">
<div className="drawer-tier-label">
<span className="drawer-tier-num">01</span>
<span>Chapter Core &amp; Governance</span>
</div>
<div className="drawer-tabs-grid">
<button aria-pressed={p.tab === "overview"} hidden={!p.showLink("overview", "Dashboard Overview Home")} className={"portal-tab drawer-tab-item" + (p.tab === "overview" ? " active" : "")} type="button" data-tab="overview" id="tab-btn-overview">
<span style={{ display: "flex", alignItems: "center", gap: "9px" }}>
<span className="tab-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"></rect><rect width="7" height="5" x="14" y="3" rx="1"></rect><rect width="7" height="9" x="14" y="12" rx="1"></rect><rect width="7" height="5" x="3" y="16" rx="1"></rect></svg></span>
<span>Dashboard Overview</span>
</span>
<span style={{ fontSize: "11px", color: "var(--faint)" }}>Home</span>
</button>
<button aria-pressed={p.tab === "notices"} hidden={!p.showLink("notices", "Notices & Circulars 0")} className={"portal-tab drawer-tab-item" + (p.tab === "notices" ? " active" : "")} type="button" data-tab="notices" id="tab-btn-notices">
<span style={{ display: "flex", alignItems: "center", gap: "9px" }}>
<span className="tab-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg></span>
<span>Notices &amp; Circulars</span>
</span>
<span className="tab-badge" id="noticesCountBadge">{p.content.notices.length}</span>
</button>
<button aria-pressed={p.tab === "officers"} hidden={!p.showLink("officers", "Office Bearers Directory Council")} className={"portal-tab drawer-tab-item" + (p.tab === "officers" ? " active" : "")} type="button" data-tab="officers" id="tab-btn-officers">
<span style={{ display: "flex", alignItems: "center", gap: "9px" }}>
<span className="tab-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg></span>
<span>Office Bearers Directory</span>
</span>
<span style={{ fontSize: "11px", color: "var(--faint)" }}>Council</span>
</button>
</div>
</div>

<div hidden={!p.showTier([["activities", "Activity Tracks & Events 0"], ["minutes", "Meeting Minutes (MoM) Archive"]])} className="drawer-tier-group" data-tier-block="2">
<div className="drawer-tier-label">
<span className="drawer-tier-num">02</span>
<span>Operations &amp; Activities</span>
</div>
<div className="drawer-tabs-grid">
<button aria-pressed={p.tab === "activities"} hidden={!p.showLink("activities", "Activity Tracks & Events 0")} className={"portal-tab drawer-tab-item" + (p.tab === "activities" ? " active" : "")} type="button" data-tab="activities" id="tab-btn-activities">
<span style={{ display: "flex", alignItems: "center", gap: "9px" }}>
<span className="tab-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg></span>
<span>Activity Tracks &amp; Events</span>
</span>
<span className="tab-count" id="eventsCountBadge">{p.content.events.length}</span>
</button>
<button aria-pressed={p.tab === "minutes"} hidden={!p.showLink("minutes", "Meeting Minutes (MoM) Archive")} className={"portal-tab drawer-tab-item" + (p.tab === "minutes" ? " active" : "")} type="button" data-tab="minutes" id="tab-btn-minutes">
<span style={{ display: "flex", alignItems: "center", gap: "9px" }}>
<span className="tab-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path><rect width="8" height="4" x="8" y="2" rx="1" ry="1"></rect></svg></span>
<span>Meeting Minutes (MoM)</span>
</span>
<span style={{ fontSize: "11px", color: "var(--faint)" }}>Archive</span>
</button>
</div>
</div>

<div hidden={!p.showTier([["hub", "Student Hub & Study Vault Resources"], ["certificates", "Certificate Verification Vault Auth"], ["upload", "Content Publishing Studio Admin"], ["profile", "My Profile & Virtual ID Card Credentials"]])} className="drawer-tier-group" data-tier-block="3">
<div className="drawer-tier-label">
<span className="drawer-tier-num">03</span>
<span>Student Services &amp; Publishing</span>
</div>
<div className="drawer-tabs-grid">
<button aria-pressed={p.tab === "hub"} hidden={!p.showLink("hub", "Student Hub & Study Vault Resources")} className={"portal-tab drawer-tab-item" + (p.tab === "hub" ? " active" : "")} type="button" data-tab="hub" id="tab-btn-hub">
<span style={{ display: "flex", alignItems: "center", gap: "9px" }}>
<span className="tab-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg></span>
<span>Student Hub &amp; Study Vault</span>
</span>
<span style={{ fontSize: "11px", color: "var(--faint)" }}>Resources</span>
</button>
<button aria-pressed={p.tab === "certificates"} hidden={!p.showLink("certificates", "Certificate Verification Vault Auth")} className={"portal-tab drawer-tab-item" + (p.tab === "certificates" ? " active" : "")} type="button" data-tab="certificates" id="tab-btn-certificates">
<span style={{ display: "flex", alignItems: "center", gap: "9px" }}>
<span className="tab-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg></span>
<span>Certificate Verification Vault</span>
</span>
<span style={{ fontSize: "11px", color: "var(--faint)" }}>Auth</span>
</button>

<button aria-pressed={p.tab === "upload"} hidden={!p.showLink("upload", "Content Publishing Studio Admin")} className={"portal-tab drawer-tab-item member-only-tab" + (p.tab === "upload" ? " active" : "")} type="button" data-tab="upload" id="tab-btn-upload">
<span style={{ display: "flex", alignItems: "center", gap: "9px" }}>
<span className="tab-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg></span>
<span>Content Publishing Studio</span>
</span>
<span className="tab-badge" style={{ background: "rgba(47,111,237,0.18)", color: "var(--blue)" }}>Admin</span>
</button>
<button aria-pressed={p.tab === "profile"} hidden={!p.showLink("profile", "My Profile & Virtual ID Card Credentials")} className={"portal-tab drawer-tab-item" + (p.tab === "profile" ? " active" : "")} type="button" data-tab="profile" id="tab-btn-profile">
<span style={{ display: "flex", alignItems: "center", gap: "9px" }}>
<span className="tab-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="14" x="3" y="5" rx="2"></rect><circle cx="9" cy="12" r="2"></circle><line x1="15" y1="10" x2="17" y2="10"></line><line x1="15" y1="14" x2="17" y2="14"></line></svg></span>
<span>My Profile &amp; Virtual ID Card</span>
</span>
<span style={{ fontSize: "11px", color: "var(--faint)" }}>Credentials</span>
</button>
</div>
</div>

<div hidden={!p.showTier([["webmaster", "Webmaster & Public CMS Public Website CMS Exclusive"]])} className="drawer-tier-group webmaster-only-tier" id="drawerTierWebmaster" data-tier-block="4">
<div className="drawer-tier-label" style={{ color: "#d97706" }}>
<span className="drawer-tier-num" style={{ background: "rgba(245,158,11,0.15)", color: "#d97706", border: "1px solid rgba(245,158,11,0.3)" }}>04</span>
<span>Webmaster &amp; Public CMS</span>
</div>
<div className="drawer-tabs-grid">
<button hidden={!p.isPublisher} aria-pressed={p.tab === "webmaster"} className={"portal-tab drawer-tab-item webmaster-tab-btn" + (p.tab === "webmaster" ? " active" : "")} type="button" data-tab="webmaster" id="tab-btn-webmaster" style={{ borderLeft: "3px solid #f59e0b", background: "linear-gradient(90deg, rgba(245,158,11,0.06), transparent)" }}>
<span style={{ display: "flex", alignItems: "center", gap: "9px" }}>
<span className="tab-icon" style={{ color: "#f59e0b" }}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="m4.93 4.93 4.24 4.24"></path><path d="m14.83 9.17 4.24-4.24"></path><path d="m14.83 14.83 4.24 4.24"></path><path d="m9.17 14.83-4.24 4.24"></path></svg></span>
<span style={{ fontWeight: "700", color: "var(--ink)" }}>Public Website CMS</span>
</span>
<span className="tab-badge" style={{ background: "rgba(245,158,11,0.22)", color: "#b45309", fontWeight: "800" }}>Exclusive</span>
</button>
</div>
</div>

<ExtraDirectoryLinks portal={p} />
</div>

<div className="drawer-footer">
<span style={{ color: "var(--muted)", fontWeight: "600" }}>ICEM ACM Student Chapter</span>
<div className="drawer-site-links">
<Link className="btn btn-outline btn-sm" href="/calendar/">Academic Calendar</Link>
<Link className="btn btn-outline btn-sm" href="/">Public Website</Link>
</div>
<button className="btn btn-outline btn-sm drawer-logout-btn" type="button" style={{ padding: "4px 10px", fontSize: "12px" }}>Sign Out</button>
</div>
</aside>
</dialog>
    </>
  );
}
