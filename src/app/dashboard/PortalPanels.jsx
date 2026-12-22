import Link from "next/link";
import ExtraPortalTools from "./ExtraPortalTools";
import { NoticeSpotlight, NoticeList, ActivityCards, MeetingCards, ResourceCards, UploadList } from "./PortalContent";

export default function PortalPanels({ portal: p }) {
  return (
    <>
<main className="dashboard-wrapper"><div className="wrap">
<div className="portal-breadcrumb">
<div className="portal-breadcrumb-links">
<Link href="/">ICEM</Link>
<span>/</span>
<Link href="/about/">Dept. of AI &amp; DS</Link>
<span>/</span>
<span style={{ color: "var(--ink)", fontWeight: "600" }} id="currentBreadcrumbTab">{p.title}</span>
</div>
<div className="portal-breadcrumb-status">
<span className="eyebrow" style={{ background: "transparent", border: "none", padding: "0", color: "var(--green)" }}><span className="dot"></span></span>
        Charter Active • Session 2026–27
      </div>
</div>
{p.tab === "overview" && (
<section className={"tab-pane" + (p.tab === "overview" ? " active" : "")} id="tab-overview">

<div className="dash-banner">
<div className="dash-banner-content">
<span className="eyebrow"><span className="dot"></span> Official Chapter Charter 2026–27</span>
<h1>Welcome, <span id="dashWelcomeName">{p.session.name}</span></h1>
<p>
            Established under the <b>Department of Artificial Intelligence &amp; Data Science (AI &amp; DS)</b>.
            ACM is a premier global computing society dedicated to hands-on technical learning, research orientation,
            hackathons, and industry mentorship for all department students.
          </p>
<div className="banner-actions">
<button className="btn btn-coral" type="button" data-switch-tab="notices">
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"></path><path d="M6 6h10M6 10h10"></path></svg> Read Official Circulars
            </button>
<button className="btn btn-outline" type="button" data-switch-tab="officers">
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg> View Office Bearers
            </button>
<button className="btn btn-blue" type="button" data-switch-tab="activities">
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>Explore Activity Tracks
            </button>

<button hidden={!p.isPublisher} className="btn btn-green member-only" type="button" data-switch-tab="upload" style={{ boxShadow: "0 4px 12px rgba(15,169,104,0.25)" }}>
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg> Upload Content / Event
            </button>

<button hidden={!p.isPublisher} className="btn btn-blue webmaster-only-btn" type="button" id="bannerBtnWebmaster" data-switch-tab="webmaster" style={{ background: "linear-gradient(135deg, #f59e0b, #d97706)", border: "none", boxShadow: "0 4px 14px rgba(217,119,6,0.35)", color: "#fff", fontWeight: "700" }}>
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><circle cx="12" cy="12" r="10"></circle><path d="m4.93 4.93 4.24 4.24"></path><path d="m14.83 9.17 4.24-4.24"></path><path d="m14.83 14.83 4.24 4.24"></path><path d="m9.17 14.83-4.24 4.24"></path></svg>Public Site CMS
            </button>
<button className="btn btn-outline" type="button" data-switch-tab="profile">
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="14" x="3" y="5" rx="2"></rect><circle cx="9" cy="12" r="2"></circle><line x1="15" y1="10" x2="17" y2="10"></line><line x1="15" y1="14" x2="17" y2="14"></line></svg> Digital Member ID Card
            </button>
</div>
</div>
</div>

<div className="stats-strip">
<div className="stat-card">
<div className="num">6</div>
<div className="label">Elected Office Bearers</div>
<div className="sub">Appointed by HOD &amp; Faculty</div>
</div>
<div className="stat-card">
<div className="num" id="statTracksCount">{p.content.events.length}</div>
<div className="label">Live Activity Tracks</div>
<div className="sub">Workshops, Hackathons, Talks &amp; Papers</div>
</div>
<div className="stat-card">
<div className="num">100%</div>
<div className="label">Department Inclusion</div>
<div className="sub">All Students recognized as ACM Members</div>
</div>
<div className="stat-card">
<div className="num">Global</div>
<div className="label">Professional Affiliation</div>
<div className="sub">Association for Computing Machinery</div>
</div>
</div>

<div className="dash-section">
<div className="dash-section-head">
<div>
<span className="eyebrow"><span className="dot"></span> Official Dispatch</span>
<h2>Latest Department Announcement</h2>
<p>From the Office of the Head of Department &amp; Executive Council.</p>
</div>
<div style={{ display: "flex", gap: "10px" }}>
<button hidden={!p.isPublisher} className="btn btn-blue btn-sm member-only" type="button" id="overviewQuickUploadNoticeBtn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>Upload Notice</button>
<button className="btn btn-outline btn-sm" type="button" data-switch-tab="notices">View All Circulars →</button>
</div>
</div>
<div id="overviewSpotlightContainer"><NoticeSpotlight portal={p} /></div>
</div>

<div className="dash-section">
<div className="dash-section-head">
<div>
<span className="eyebrow"><span className="dot"></span> Quick Navigation</span>
<h2>College Portal Sections</h2>
<p>Direct access to official chapter services and records.</p>
</div>
</div>
<div className="portal-quick-grid">
<button type="button" className="quick-nav-card" data-switch-tab="notices">
<div className="card-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg></div>
<h3>Notices &amp; Circulars</h3>
<p>Official memos, executive orders, faculty circulars, and departmental event schedules.</p>
<span className="card-link">View Circulars →</span>
</button>
<button type="button" className="quick-nav-card" data-switch-tab="officers">
<div className="card-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg></div>
<h3>Leadership Directory</h3>
<p>Meet the Faculty Advisors and Student Council overseeing chapter operations.</p>
<span className="card-link">Meet Office Bearers →</span>
</button>
<button type="button" className="quick-nav-card" data-switch-tab="activities">
<div className="card-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg></div>
<h3>Activity Tracks &amp; Events</h3>
<p>Explore technical workshops, coding leagues, hackathons, research, and career talks.</p>
<span className="card-link">Explore Programs →</span>
</button>
<button hidden={!p.isPublisher} type="button" className="quick-nav-card member-only" data-switch-tab="upload">
<div className="card-icon" style={{ background: "var(--green-soft)", color: "var(--green)" }}><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg></div>
<h3>Content Upload Studio</h3>
<p>Publish announcements, post upcoming workshops, and share study files directly.</p>
<span className="card-link" style={{ color: "var(--green)" }}>Open Studio →</span>
</button>
<button hidden={p.isPublisher} type="button" className="quick-nav-card" data-switch-tab="hub">
<div className="card-icon"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg></div>
<h3>Student Hub &amp; Pitch</h3>
<p>Pitch your workshop topic, volunteer for organizing committees, and access repositories.</p>
<span className="card-link">Enter Member Hub →</span>
</button>
</div>
</div>

</section>
)}

{p.tab === "notices" && (
<section className={"tab-pane" + (p.tab === "notices" ? " active" : "")} id="tab-notices">
<div className="dash-section-head">
<div>
<span className="eyebrow"><span className="dot"></span> Official Bulletin</span>
<h2>Notices, Circulars &amp; Executive Orders</h2>
<p>Verified departmental announcements issued by the Head of Department and Faculty Coordinators.</p>
</div>
<div className="circular-meta-bar" style={{ marginBottom: "0" }}>
<button className="btn btn-outline btn-sm" type="button" id="printCircularBtn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect width="12" height="8" x="6" y="14"></rect></svg>Print / Save Circular (PDF)</button>
<button hidden={!p.isPublisher} className="btn btn-blue btn-sm member-only" type="button" id="btnOpenNoticeModal"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>Upload New Notice</button>
</div>
</div>

<div hidden={!p.isPublisher} className="member-action-bar member-only">
<div className="member-action-bar-text">
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg><b>Webmaster Publishing Panel:</b> You have authority to publish new circulars and announcements to all students.
        </div>
<div className="member-action-bar-btns">
<button className="btn btn-blue btn-sm" type="button" id="btnUploadNoticeTop"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>Publish Announcement</button>
<button className="btn btn-outline btn-sm" type="button" data-switch-tab="upload">Content Studio</button>
</div>
</div>

<div className="user-readonly-banner user-only">
<span>ℹ️</span>
<div><b>Student Portal Mode:</b> You are viewing official departmental notices published by Chapter Office Bearers.</div>
</div>

<div id="noticesContainer"><NoticeList portal={p} /></div>
</section>
)}

{p.tab === "officers" && (
<section className={"tab-pane" + (p.tab === "officers" ? " active" : "")} id="tab-officers">
<div className="dash-section-head">
<div>
<span className="eyebrow"><span className="dot"></span> Chapter Directory</span>
<h2>Executive Office Bearers (2026–27)</h2>
<p>Finalized in consultation with the HOD and Department Faculty Members.</p>
</div>
</div>

<div className="officers-filter-bar">
<div className="circular-meta-bar" style={{ marginBottom: "0" }}>
<button aria-pressed={p.officerFilter === "all"} className={"filter-btn" + (p.officerFilter === "all" ? " active" : "")} type="button" data-filter-officer="all">All Leadership (8)</button>
<button aria-pressed={p.officerFilter === "faculty"} className={"filter-btn" + (p.officerFilter === "faculty" ? " active" : "")} type="button" data-filter-officer="faculty">Faculty Advisors (2)</button>
<button aria-pressed={p.officerFilter === "student"} className={"filter-btn" + (p.officerFilter === "student" ? " active" : "")} type="button" data-filter-officer="student">Student Council (6)</button>
</div>
<div className="officers-search">
<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
<input aria-label="Search office bearers" type="text" id="officerSearchInput" placeholder="Filter by name or role..." name="officerSearchInput" />
</div>
</div>
<div className="committee-grid" id="officersGrid">

<div hidden={!p.showOfficer("faculty", "mt dr manjusha tatiya hod provides institutional guidance, academic leadership, departmental patronage, and strategic direction for the icem acm student chapter. portfolio: department leadership hod ai & ds")} className="officer-card lead-faculty" data-role-type="faculty" data-officer-name="Dr Manjusha Tatiya HOD">
<div className="officer-header">
<div className="officer-avatar" style={{ background: "linear-gradient(135deg,#e0e7ff,#c7d2fe)", color: "var(--blue)" }}>MT</div>
<div className="officer-info">
<h4>Dr Manjusha Tatiya</h4>
<div className="officer-position" style={{ color: "var(--blue)" }}>HOD</div>
</div>
</div>
<div className="officer-duties">
            Provides institutional guidance, academic leadership, departmental patronage, and strategic direction for the ICEM ACM Student Chapter.
          </div>
<div className="officer-footer">
<span>Portfolio: <b>Department Leadership</b></span>
<span>HOD AI &amp; DS</span>
</div>
</div>

<div hidden={!p.showOfficer("faculty", "sb dr. s. d. babar acm student chapter coordinator & financer directs chapter coordination, faculty mentorship, financial budgeting, sponsorships, and institutional execution across all chapter activities. portfolio: coordination & finance faculty coordinator")} className="officer-card lead-faculty" data-role-type="faculty" data-officer-name="Dr. S. D. Babar ACM Student Chapter Coordinator Financer">
<div className="officer-header">
<div className="officer-avatar" style={{ background: "linear-gradient(135deg,#e0e7ff,#c7d2fe)", color: "var(--blue)" }}>SB</div>
<div className="officer-info">
<h4>Dr. S. D. Babar</h4>
<div className="officer-position" style={{ color: "var(--blue)" }}>ACM Student Chapter Coordinator &amp; Financer</div>
</div>
</div>
<div className="officer-duties">
            Directs chapter coordination, faculty mentorship, financial budgeting, sponsorships, and institutional execution across all chapter activities.
          </div>
<div className="officer-footer">
<span>Portfolio: <b>Coordination &amp; Finance</b></span>
<span>Faculty Coordinator</span>
</div>
</div>

<div hidden={!p.showOfficer("student", "ps parth sawant chapter chair leads chapter operations, coordinates with faculty advisors, oversees strategic execution of all student activities, and chairs executive council meetings. portfolio: executive & strategy ai & ds")} className="officer-card lead-chair" data-role-type="student" data-officer-name="Parth Sawant Chapter Chair">
<div className="officer-header">
<div className="officer-avatar" style={{ color: "var(--coral)" }}>PS</div>
<div className="officer-info">
<h4>Parth Sawant</h4>
<div className="officer-position">Chapter Chair</div>
</div>
</div>
<div className="officer-duties">
            Leads chapter operations, coordinates with faculty advisors, oversees strategic execution of all student activities, and chairs executive council meetings.
          </div>
<div className="officer-footer">
<span>Portfolio: <b>Executive &amp; Strategy</b></span>
<span>AI &amp; DS</span>
</div>
</div>

<div hidden={!p.showOfficer("student", "sm samruddhi morde vice chair assists the chair in day-to-day operations, spearheads cross-departmental collaboration, event scheduling, and community engagement initiatives. portfolio: operations & outreach ai & ds")} className="officer-card lead-vc" data-role-type="student" data-officer-name="Samruddhi Morde Vice Chair">
<div className="officer-header">
<div className="officer-avatar" style={{ color: "var(--blue)" }}>SM</div>
<div className="officer-info">
<h4>Samruddhi Morde</h4>
<div className="officer-position" style={{ color: "var(--blue)" }}>Vice Chair</div>
</div>
</div>
<div className="officer-duties">
            Assists the Chair in day-to-day operations, spearheads cross-departmental collaboration, event scheduling, and community engagement initiatives.
          </div>
<div className="officer-footer">
<span>Portfolio: <b>Operations &amp; Outreach</b></span>
<span>AI &amp; DS</span>
</div>
</div>

<div hidden={!p.showOfficer("student", "at aaditya topare secretary maintains official chapter records, manages documentation, drafts meeting minutes, schedules official proceedings, and liaises with acm national headquarters. portfolio: documentation & records ai & ds")} className="officer-card" data-role-type="student" data-officer-name="Aaditya Topare Secretary">
<div className="officer-header">
<div className="officer-avatar">AT</div>
<div className="officer-info">
<h4>Aaditya Topare</h4>
<div className="officer-position">Secretary</div>
</div>
</div>
<div className="officer-duties">
            Maintains official chapter records, manages documentation, drafts meeting minutes, schedules official proceedings, and liaises with ACM national headquarters.
          </div>
<div className="officer-footer">
<span>Portfolio: <b>Documentation &amp; Records</b></span>
<span>AI &amp; DS</span>
</div>
</div>

<div hidden={!p.showOfficer("student", "bd biswas deep web - master manages official chapter portals, oversees web infrastructure, repositories, hackathon registration pipelines, and digital technical platforms. portfolio: digital platforms & dev ai & ds")} className="officer-card" data-role-type="student" data-officer-name="Biswas Deep Web - Master Webmaster">
<div className="officer-header">
<div className="officer-avatar">BD</div>
<div className="officer-info">
<h4>Biswas Deep</h4>
<div className="officer-position">Web - Master</div>
</div>
</div>
<div className="officer-duties">
            Manages official chapter portals, oversees web infrastructure, repositories, hackathon registration pipelines, and digital technical platforms.
          </div>
<div className="officer-footer">
<span>Portfolio: <b>Digital Platforms &amp; Dev</b></span>
<span>AI &amp; DS</span>
</div>
</div>

<div hidden={!p.showOfficer("student", "sk shridhar kumbhar treasurer oversees chapter budgets, manages event sponsorships, tracks financial allocation for hackathon prizes, and ensures transparent auditing of chapter assets. portfolio: finance & sponsorships ai & ds")} className="officer-card" data-role-type="student" data-officer-name="Shridhar Kumbhar Treasurer">
<div className="officer-header">
<div className="officer-avatar">SK</div>
<div className="officer-info">
<h4>Shridhar Kumbhar</h4>
<div className="officer-position">Treasurer</div>
</div>
</div>
<div className="officer-duties">
            Oversees chapter budgets, manages event sponsorships, tracks financial allocation for hackathon prizes, and ensures transparent auditing of chapter assets.
          </div>
<div className="officer-footer">
<span>Portfolio: <b>Finance &amp; Sponsorships</b></span>
<span>AI &amp; DS</span>
</div>
</div>

<div hidden={!p.showOfficer("student", "ku khushi umathe membership chair drives student onboarding across cohorts, manages membership directories, coordinates student grievances, and ensures inclusive student participation. portfolio: student relations & growth ai & ds")} className="officer-card" data-role-type="student" data-officer-name="Khushi Umathe Membership Chair">
<div className="officer-header">
<div className="officer-avatar">KU</div>
<div className="officer-info">
<h4>Khushi Umathe</h4>
<div className="officer-position">Membership Chair</div>
</div>
</div>
<div className="officer-duties">
            Drives student onboarding across cohorts, manages membership directories, coordinates student grievances, and ensures inclusive student participation.
          </div>
<div className="officer-footer">
<span>Portfolio: <b>Student Relations &amp; Growth</b></span>
<span>AI &amp; DS</span>
</div>
</div>
</div>
</section>
)}

{p.tab === "activities" && (
<section className={"tab-pane" + (p.tab === "activities" ? " active" : "")} id="tab-activities">
<div className="dash-section-head">
<div>
<span className="eyebrow"><span className="dot"></span> Strategic Action Plan</span>
<h2>Activity Tracks &amp; Scheduled Programs</h2>
<p>Programs designed to uplift technical competencies, placement readiness, and research orientation.</p>
</div>
<div className="circular-meta-bar" style={{ marginBottom: "0", display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
<Link className="btn btn-outline btn-sm" href="/calendar/"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>Open Full Academic Calendar</Link>
<button hidden={!p.isPublisher} className="btn btn-blue btn-sm member-only activity-publisher-only" type="button" id="btnOpenEventModal"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>Post New Event / Activity</button>
</div>
</div>

<div hidden={!p.isPublisher} className="member-action-bar member-only activity-publisher-only">
<div className="member-action-bar-text">
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg><b>Webmaster Event Publisher:</b> Add and broadcast new workshops, coding competitions, or guest lectures to all students.
        </div>
<button hidden={!p.isPublisher} className="btn btn-blue btn-sm activity-publisher-only" type="button" id="btnUploadEventTop"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>Add New Event</button>
</div>

<div className="user-readonly-banner user-only">
<span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg></span>
<div><b>Browse &amp; RSVP:</b> Check out the activity tracks and workshops published by the chapter committee. Click <b>"RSVP / Join"</b> to register.</div>
</div>

<div className="circular-meta-bar" style={{ marginBottom: "20px" }}>
<button aria-pressed={p.trackFilter === "all"} className={"filter-btn" + (p.trackFilter === "all" ? " active" : "")} type="button" data-filter-track="all">All Tracks &amp; Events</button>
<button aria-pressed={p.trackFilter === "tech"} className={"filter-btn" + (p.trackFilter === "tech" ? " active" : "")} type="button" data-filter-track="tech">Technical &amp; AI/ML</button>
<button aria-pressed={p.trackFilter === "competition"} className={"filter-btn" + (p.trackFilter === "competition" ? " active" : "")} type="button" data-filter-track="competition">Competitive &amp; Hackathons</button>
<button aria-pressed={p.trackFilter === "career"} className={"filter-btn" + (p.trackFilter === "career" ? " active" : "")} type="button" data-filter-track="career">Career &amp; Industry</button>
<button aria-pressed={p.trackFilter === "research"} className={"filter-btn" + (p.trackFilter === "research" ? " active" : "")} type="button" data-filter-track="research">Research &amp; Papers</button>
</div>

<div className="activities-grid" id="activitiesGrid"><ActivityCards portal={p} /></div>
</section>
)}

{p.tab === "minutes" && (
<section className={"tab-pane" + (p.tab === "minutes" ? " active" : "")} id="tab-minutes">
<div className="dash-section-head">
<div>
<span className="eyebrow"><span className="dot"></span> Council Secretariat</span>
<h2>Executive Council Proceedings &amp; Meeting Minutes (MoM)</h2>
<p>Official records of Chapter Council sessions, strategic resolutions, and student portfolio assignments.</p>
</div>
<div className="circular-meta-bar" style={{ marginBottom: "0" }}>
<button className="btn btn-outline btn-sm" type="button" id="printMinutesBtn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect width="12" height="8" x="6" y="14"></rect></svg>Print MoM Archive (PDF)</button>
<button hidden={!p.isPublisher} className="btn btn-blue btn-sm member-only" type="button" id="btnOpenMomModal"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>Record New Minutes (MoM)</button>
</div>
</div>

<div hidden={!p.isPublisher} className="member-action-bar member-only">
<div className="member-action-bar-text">
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg><b>Secretariat Council Panel:</b> Draft and record formal meeting proceedings, council resolutions, and officer action item deadlines.
        </div>
<button className="btn btn-blue btn-sm" type="button" id="btnRecordMomTop"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>Record Council Meeting</button>
</div>

<div id="minutesContainer"><MeetingCards portal={p} /></div>
</section>
)}

{p.tab === "hub" && (
<section className={"tab-pane" + (p.tab === "hub" ? " active" : "")} id="tab-hub">

<div className="action-hub">
<div className="action-hub-left">
<span className="eyebrow" style={{ marginBottom: "8px" }}><span className="dot"></span> Student Initiative</span>
<h3>Get Involved in Chapter Activities</h3>
<p>Whether you want to build projects, volunteer in organizing events, or present a research paper, your contribution matters.</p>
</div>
<div className="action-hub-buttons">
<button className="btn btn-coral" type="button" id="pitchIdeaBtn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-1 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"></path><path d="M9 18h6"></path><path d="M10 22h4"></path></svg>Pitch an Event / Workshop</button>
<button className="btn btn-outline" type="button" id="volunteerBtn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><polyline points="16 11 18 13 22 9"></polyline></svg>Volunteer for Team</button>
</div>
</div>
<div className="dash-section-head">
<div>
<span className="eyebrow"><span className="dot"></span> Academic Vault</span>
<h2>Chapter Repositories &amp; Learning Hub</h2>
<p>Curated computing tools, research databases, code starters, and placement assets.</p>
</div>
<div hidden={!p.isPublisher} className="circular-meta-bar member-only" style={{ marginBottom: "0" }}>
<button className="btn btn-blue btn-sm" type="button" id="btnOpenResourceModal"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>Upload New Material</button>
</div>
</div>

<div hidden={!p.isPublisher} className="member-action-bar member-only">
<div className="member-action-bar-text">
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg><b>Webmaster Resource Publisher:</b> Upload new study notebooks, slide decks, and placement materials for student members.
        </div>
<button className="btn btn-blue btn-sm" type="button" id="btnUploadResourceTop"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>Share New Material</button>
</div>

<div className="resources-grid" id="resourcesGrid"><ResourceCards portal={p} /></div>

<div className="notice-card secondary-notice" style={{ borderLeftColor: "var(--blue)" }}>
<div className="notice-header">
<span className="notice-tag blue-tag">Chapter Secretariat Helpdesk</span>
<span className="notice-date">Department of AI &amp; Data Science</span>
</div>
<h3>Need Assistance or Want to Propose an Official Collaboration?</h3>
<div className="notice-body">
<p>Reach out directly to the Office Bearers for query resolution regarding membership, workshop certifications, or team registrations.</p>
<div style={{ marginTop: "10px", fontSize: "13px", color: "var(--ink)", display: "flex", gap: "18px", flexWrap: "wrap" }}>
<span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ verticalAlign: "-1px" }}><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg> <b>Email:</b> acmstudentchapter@indiraicem.ac.in</span>
<span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: "-2px", marginRight: "4px" }}><line x1="2" y1="22" x2="22" y2="22"></line><line x1="6" y1="18" x2="6" y2="11"></line><line x1="10" y1="18" x2="10" y2="11"></line><line x1="14" y1="18" x2="14" y2="11"></line><line x1="18" y1="18" x2="18" y2="11"></line><polygon points="12 2 20 7 4 7"></polygon></svg> <b>Office:</b> AI &amp; DS Dept. Faculty Block, ICEM Pune</span>
<span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ verticalAlign: "-1px" }}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path></svg> <b>Student Coordinator:</b> <a href="tel:+917700024760" style={{ color: "inherit" }}>+91 7700 024 760</a></span>
<span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: "-2px", marginRight: "4px" }}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg> <b>Webmaster:</b> Biswas Deep</span>
</div>
</div>
</div>
</section>
)}

{p.tab === "certificates" && (
<section className={"tab-pane" + (p.tab === "certificates" ? " active" : "")} id="tab-certificates">
<div className="dash-section-head">
<div>
<span className="eyebrow"><span className="dot"></span> Credential Authentication</span>
<h2>Certificate Verification Vault &amp; Student Credentials</h2>
<p>Instant digital verification of certificates issued for chapter workshops, hackathons, and bootcamps.</p>
</div>
</div>
<div className="cert-verify-wrap">

<div className="cert-search-card">
<div className="cert-search-grid">
<div>
<h3 style={{ fontSize: "18px", marginBottom: "6px" }}>Verify Authentic Credential</h3>
<p style={{ fontSize: "13.5px", color: "var(--muted)", marginBottom: "14px" }}>
                Enter the unique Certificate Identification Code printed on your credential or select a quick-sample below:
              </p>
<form className="cert-search-input-row" id="formVerifyCert">
<input aria-label="Certificate ID" type="text" id="certInputId" placeholder="e.g. ACM-ICEM-2026-AI892" required name="certInputId" required />
<button className="btn btn-blue" type="submit"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>Verify Credential</button>
</form>
<div style={{ marginTop: "14px", display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", fontSize: "12px" }}>
<span style={{ color: "var(--muted)", fontWeight: "600" }}>Quick Demo Tests:</span>
<button className="btn btn-outline btn-sm" type="button" data-cert-sample="ACM-ICEM-2026-AI892">AI Bootcamp (Deep Biswas)</button>
<button className="btn btn-outline btn-sm" type="button" data-cert-sample="ACM-ICEM-2026-WIN01">Hackathon 1st Prize (Team Neural)</button>
<button className="btn btn-outline btn-sm" type="button" data-cert-sample="ACM-ICEM-2026-DEV44">Full-Stack Sprint (Rahul Verma)</button>
</div>
</div>

<div style={{ background: "var(--surface-alt)", border: "1px solid var(--line)", borderRadius: "var(--radius)", padding: "20px 22px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
<span><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg></span>
<div>
<div style={{ fontFamily: "var(--heading)", fontWeight: "700", fontSize: "14.5px", color: "var(--ink)" }}>Tamper-Evident Authentication</div>
<div style={{ fontSize: "11.5px", color: "var(--green)", fontWeight: "600" }}>Institutional Register Verified</div>
</div>
</div>
<p style={{ fontSize: "12.5px", color: "var(--muted)", lineHeight: "1.6", marginBottom: "12px" }}>
                All credentials issued under ICEM ACM Student Chapter are cryptographically logged with unique identification hashes. Verification certifies authentic attendance, evaluation grades, and faculty sponsorship.
              </p>
<div style={{ display: "flex", gap: "12px", fontSize: "11.5px", color: "var(--faint)", flexWrap: "wrap" }}>
<span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: "-2px", marginRight: "4px" }}><line x1="2" y1="22" x2="22" y2="22"></line><line x1="6" y1="18" x2="6" y2="11"></line><line x1="10" y1="18" x2="10" y2="11"></line><line x1="14" y1="18" x2="14" y2="11"></line><line x1="18" y1="18" x2="18" y2="11"></line><polygon points="12 2 20 7 4 7"></polygon></svg>Dept. of AI &amp; DS</span>
<span>•</span>
<span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: "-2px", marginRight: "4px" }}><rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>Tamper-Proof Audit</span>
<span>•</span>
<span><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: "-2px", marginRight: "4px" }}><rect width="5" height="5" x="3" y="3"></rect><rect width="5" height="5" x="16" y="3"></rect><rect width="5" height="5" x="3" y="16"></rect><path d="M21 16h-3a2 2 0 0 0-2 2v3"></path><path d="M21 21v.01"></path><path d="M12 7v3a2 2 0 0 1-2 2H7"></path><path d="M3 12h.01"></path><path d="M12 3h.01"></path><path d="M12 16v.01"></path><path d="M16 12h1"></path><path d="M21 12v.01"></path><path d="M12 21v-1"></path></svg>Instant QR Validation</span>
</div>
</div>
</div>
</div>

<div hidden={!p.cert || p.cert.notFound} id="certResultContainer">
<div className="cert-credential-card" id="certCredentialCard">
<div className="cert-gold-seal">
<span>ACM</span>
<span style={{ fontSize: "8px" }}>VERIFIED</span>
</div>
<div className="cert-credential-header">
<div style={{ fontSize: "11px", fontWeight: "700", letterSpacing: ".08em", color: "var(--muted)", textTransform: "uppercase" }}>
                INDIRA COLLEGE OF ENGINEERING &amp; MANAGEMENT, PUNE
              </div>
<div style={{ fontSize: "13px", fontWeight: "700", color: "var(--blue)", marginTop: "2px" }}>
                DEPARTMENT OF ARTIFICIAL INTELLIGENCE &amp; DATA SCIENCE
              </div>
<h3 style={{ marginTop: "8px" }}>CERTIFICATE OF MERIT &amp; ACHIEVEMENT</h3>
<div style={{ fontSize: "11.5px", color: "var(--faint)", fontFamily: "monospace" }}>
                Credential ID: <b id="dispCertId" style={{ color: "var(--ink)" }}>{p.cert?.id}</b>
</div>
</div>
<div style={{ textAlign: "center", fontSize: "13.5px", color: "var(--muted)" }}>
              This is to formally certify that
            </div>
<div className="cert-recipient-name" id="dispCertName">{p.cert?.name}</div>
<div style={{ textAlign: "center", fontSize: "13px", color: "var(--muted)", lineHeight: "1.6", maxWidth: "560px", margin: "0 auto" }}>
              bearing PRN / Roll No: <b id="dispCertPrn" style={{ color: "var(--ink)" }}>{p.cert?.prn}</b>, has satisfactorily completed all practical modules and project evaluations for the intensive program:
            </div>
<div style={{ textAlign: "center", margin: "16px 0", background: "var(--blue-soft)", padding: "10px 16px", borderRadius: "8px" }}>
<b id="dispCertEvent" style={{ fontSize: "16px", color: "var(--blue)" }}>{p.cert?.event}</b>
<div id="dispCertGrade" style={{ fontSize: "12px", color: "var(--ink)", marginTop: "3px", fontWeight: "600" }}>{p.cert?.grade}</div>
</div>
<div style={{ textAlign: "center", fontSize: "11.5px", color: "var(--faint)" }}>
              Date of Issue: <span id="dispCertDate">{p.cert?.date}</span> · Verification Hash: <span id="dispCertHash">{p.cert?.hash || "Unavailable for this credential"}</span>
</div>
<div className="cert-sign-strip">
<div>
<div style={{ fontWeight: "700", color: "var(--ink)" }}>Dr. Sunil D. Babar</div>
<div style={{ fontSize: "11px", color: "var(--muted)" }}>Faculty Chapter Sponsor</div>
</div>
<div>
<div style={{ fontSize: "11px", fontWeight: "700", color: "#0fa968", border: "1px solid #0fa968", padding: "2px 8px", borderRadius: "4px", display: "inline-block", marginBottom: "4px" }}>
                  TAMPER-EVIDENT SECURED
                </div>
<div style={{ fontSize: "10.5px", color: "var(--muted)" }}>ICEM ACM Student Chapter</div>
</div>
<div>
<div style={{ fontWeight: "700", color: "var(--ink)" }}>Dr. P. B. Pore</div>
<div style={{ fontSize: "11px", color: "var(--muted)" }}>Head of Department (AI &amp; DS)</div>
</div>
</div>
</div>
<div style={{ display: "flex", gap: "10px", justifyContent: "center", marginTop: "16px", flexWrap: "wrap" }}>
<button className="btn btn-blue btn-sm" type="button" id="btnPrintCert"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect width="12" height="8" x="6" y="14"></rect></svg>Print / Save Verified Certificate</button>
<button className="btn btn-outline btn-sm" type="button" id="btnCopyCertCode"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "4px", verticalAlign: "-2px" }}><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>Copy Credential ID</button>
</div>
</div>
{p.cert?.notFound && <p role="status" className="portal-empty">No certificate found for {p.cert.id}.</p>}

</div>
</section>
)}

{p.isPublisher && p.tab === "upload" && (
<section className={"tab-pane" + (p.tab === "upload" ? " active" : "")} id="tab-upload">

<div id="studioMemberView">
<div className="dash-section-head">
<div>
<span className="eyebrow"><span className="dot"></span> Webmaster Control Center</span>
<h2>Content Publishing &amp; Upload Studio</h2>
<p>Upload new announcements, broadcast events, and share study files. Published content will immediately appear to all students in User View.</p>
</div>
<button className="btn btn-outline btn-sm" type="button" id="btnResetToDefaults"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>Reset to Defaults</button>
</div>
<div className="studio-layout">

<div className="studio-card">

<div className="studio-nav-tabs">
<button aria-pressed={p.studioPane === "pane-upload-notice"} className={"studio-nav-tab" + (p.studioPane === "pane-upload-notice" ? " active" : "")} type="button" data-studio-pane="pane-upload-notice"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg> Upload Notice</button>
<button hidden={!p.isPublisher} aria-pressed={p.studioPane === "pane-upload-event"} className={"studio-nav-tab activity-publisher-tab" + (p.studioPane === "pane-upload-event" ? " active" : "")} type="button" id="tabStudioEvent" data-studio-pane="pane-upload-event"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg> Post Activity</button>
<button hidden={!p.isPublisher} aria-pressed={p.studioPane === "pane-upload-achievement"} className={"studio-nav-tab activity-publisher-tab" + (p.studioPane === "pane-upload-achievement" ? " active" : "")} type="button" id="tabStudioAchievement" data-studio-pane="pane-upload-achievement"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg> Add Achievement</button>
<button hidden={!p.isPublisher} aria-pressed={p.studioPane === "pane-upload-gallery"} className={"studio-nav-tab activity-publisher-tab" + (p.studioPane === "pane-upload-gallery" ? " active" : "")} type="button" id="tabStudioGallery" data-studio-pane="pane-upload-gallery"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg> Add Photo</button>
<button hidden={!p.isPublisher} aria-pressed={p.studioPane === "pane-upload-report"} className={"studio-nav-tab activity-publisher-tab" + (p.studioPane === "pane-upload-report" ? " active" : "")} type="button" id="tabStudioReport" data-studio-pane="pane-upload-report"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg> Event Report</button>
<button hidden={!p.isPublisher} aria-pressed={p.studioPane === "pane-upload-completed"} className={"studio-nav-tab activity-publisher-tab" + (p.studioPane === "pane-upload-completed" ? " active" : "")} type="button" id="tabStudioCompleted" data-studio-pane="pane-upload-completed"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> Record History</button>
<button aria-pressed={p.studioPane === "pane-upload-resource"} className={"studio-nav-tab" + (p.studioPane === "pane-upload-resource" ? " active" : "")} type="button" data-studio-pane="pane-upload-resource"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"></path><path d="M6 6h10M6 10h10"></path></svg> Upload Resource</button>
<button aria-pressed={p.studioPane === "pane-upload-cert"} className={"studio-nav-tab" + (p.studioPane === "pane-upload-cert" ? " active" : "")} type="button" data-studio-pane="pane-upload-cert"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg> Issue Certificate</button>
</div>

<div className={"studio-form-pane" + (p.studioPane === "pane-upload-notice" ? " active" : "")} id="pane-upload-notice">
<h3 style={{ fontSize: "17px", marginBottom: "6px" }}>Publish New Circular / Announcement</h3>
<p style={{ fontSize: "12.5px", color: "var(--muted)", marginBottom: "18px" }}>This will be posted to the official notices board and highlighted on the dashboard.</p>
<form id="formUploadNotice">
<div className="form-group">
<label htmlFor="noticeTitle">Circular Subject / Title *</label>
<input type="text" id="noticeTitle" placeholder="e.g. Schedule for Machine Learning Hands-on Bootcamp" required name="noticeTitle" />
</div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
<div className="form-group">
<label htmlFor="noticeCat">Notice Category *</label>
<select id="noticeCat" required name="noticeCat">
<option value="Department Circular">Department Circular</option>
<option value="Workshop &amp; Labs">Workshop &amp; Labs</option>
<option value="Hackathon Alert">Hackathon Alert</option>
<option value="Academic Memo">Academic Memo</option>
<option value="Placement Drive">Placement Drive</option>
</select>
</div>
<div className="form-group">
<label htmlFor="noticeRef">Reference Code</label>
<input type="text" id="noticeRef" placeholder="e.g. ICEM/AIDS/ACM/2026-27/004" name="noticeRef" />
</div>
</div>
<div className="form-group">
<label htmlFor="noticeIssuer">Issued By (Office Bearer / HOD) *</label>
<input defaultValue={p.session.name} type="text" id="noticeIssuer" placeholder="e.g. Parth Sawant (Chair) &amp; Aaditya Topare (Secretary)" required name="noticeIssuer" />
</div>
<div className="form-group">
<label htmlFor="noticeBody">Notice Content / Instructions *</label>
<textarea id="noticeBody" rows="4" placeholder="Enter the official decree, details, schedule, or eligibility criteria..." required name="noticeBody"></textarea>
</div>
<button className="btn btn-blue" type="submit" style={{ width: "100%", justifyContent: "center" }}>Publish Circular to Students</button>
</form>
</div>

<div className={"studio-form-pane" + (p.studioPane === "pane-upload-event" ? " active" : "")} id="pane-upload-event">
<div hidden={p.isPublisher} id="activityPublisherAuthNotice" style={{ padding: "18px", background: "rgba(235,94,85,0.08)", border: "1px solid rgba(235,94,85,0.25)", borderRadius: "10px", marginBottom: "16px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--coral-dark)" }}>
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
<div>
<b style={{ fontSize: "14px" }}>Publisher Access Restricted</b>
<p style={{ fontSize: "12.5px", margin: "2px 0 0 0", color: "var(--muted)" }}>Upcoming Activity publishing and scheduling is cryptographically locked to the authorized Chapter Webmaster.</p>
</div>
</div>
</div>
<div hidden={!p.isPublisher} id="activityPublisherFormWrap">
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px", flexWrap: "wrap", gap: "8px" }}>
<div>
<h3 style={{ fontSize: "17px", marginBottom: "4px" }}>Publish New Chapter Activity</h3>
<p style={{ fontSize: "12.5px", color: "var(--muted)" }}>Add a live activity track with direct registration, posters, and syllabus details.</p>
</div>
<span style={{ fontSize: "11px", fontWeight: "700", background: "var(--blue-soft)", color: "var(--blue)", padding: "4px 10px", borderRadius: "20px", letterSpacing: "0.4px" }}>WEBMASTER CONSOLE</span>
</div>
<form id="formUploadEvent">

<div className="form-group">
<label htmlFor="eventTitle">Activity Name *</label>
<input type="text" id="eventTitle" placeholder="e.g. Next-Gen Generative AI &amp; Deep Learning Sprint" required name="eventTitle" />
</div>

<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
<div className="form-group">
<label htmlFor="eventActivityType">Activity Type *</label>
<select id="eventActivityType" required name="eventActivityType">
<option value="Workshop">Workshop</option>
<option value="Hackathon">Hackathon</option>
<option value="Seminar">Seminar</option>
<option value="Competition">Competition</option>
<option value="Expert Talk">Expert Talk</option>
<option value="Webinar">Webinar</option>
<option value="Hands-on Bootcamp">Hands-on Bootcamp</option>
<option value="Tech Conference">Tech Conference</option>
</select>
</div>
<div className="form-group">
<label htmlFor="eventDate">Activity Date &amp; Time *</label>
<input type="date" id="eventDate" placeholder="e.g. OCT 28, 2026 · 10:00 AM" required name="eventDate" />
</div>
</div>

<div className="form-group">
<label htmlFor="eventRegLink">Registration Link (RSVP URL) *</label>
<input type="text" id="eventRegLink" placeholder="e.g. https://forms.gle/xyz123 or unstop.com/o/activity-2026" required name="eventRegLink" />
<small style={{ fontSize: "11.5px", color: "var(--muted)", marginTop: "4px", display: "block" }}>Students clicking the activity card will be redirected directly to this registration page.</small>
</div>

<div className="form-group">
<label htmlFor="eventImage">Activity Poster / Image *</label>
<div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
<input type="text" id="eventImage" placeholder="https://images.unsplash.com/... (or choose file / preset below)" style={{ flex: "1" }} required name="eventImage" />
<input type="file" id="eventImageFile" accept="image/*" style={{ display: "none" }} name="eventImageFile" />
<button className="btn btn-outline btn-sm" type="button" id="btnUploadImageFile" style={{ whiteSpace: "nowrap", padding: "9px 12px", fontSize: "12px" }}>
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "4px", verticalAlign: "-2px" }}><rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>Browse File
                      </button>
</div>

<div style={{ display: "flex", gap: "6px", marginTop: "8px", flexWrap: "wrap", alignItems: "center" }}>
<span style={{ fontSize: "11px", color: "var(--muted)", marginRight: "2px" }}>Quick Posters:</span>
<button className="btn btn-outline btn-sm preset-img-btn" type="button" data-img="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&amp;w=700&amp;auto=format&amp;fit=crop" style={{ padding: "3px 8px", fontSize: "11px" }}>Hackathon</button>
<button className="btn btn-outline btn-sm preset-img-btn" type="button" data-img="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&amp;w=700&amp;auto=format&amp;fit=crop" style={{ padding: "3px 8px", fontSize: "11px" }}>Workshop</button>
<button className="btn btn-outline btn-sm preset-img-btn" type="button" data-img="https://images.unsplash.com/photo-1550439062-609e1531270e?q=80&amp;w=700&amp;auto=format&amp;fit=crop" style={{ padding: "3px 8px", fontSize: "11px" }}>Seminar</button>
<button className="btn btn-outline btn-sm preset-img-btn" type="button" data-img="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&amp;w=700&amp;auto=format&amp;fit=crop" style={{ padding: "3px 8px", fontSize: "11px" }}>Coding</button>
<button className="btn btn-outline btn-sm preset-img-btn" type="button" data-img="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&amp;w=700&amp;auto=format&amp;fit=crop" style={{ padding: "3px 8px", fontSize: "11px" }}>Conference</button>
</div>

<div hidden={!p.images.eventImage} id="eventImagePreviewWrap" style={{ marginTop: "10px", height: "120px", borderRadius: "8px", overflow: "hidden", background: "#0d121f", position: "relative" }}>
<img src={p.images.eventImage || undefined} id="eventImagePreview" alt="Poster preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
<span style={{ position: "absolute", bottom: "6px", right: "8px", background: "rgba(0,0,0,0.6)", color: "#fff", fontSize: "10px", padding: "2px 6px", borderRadius: "4px" }}>Live Preview</span>
</div>
</div>

<div className="form-group">
<label htmlFor="eventDesc">Activity Description &amp; Details *</label>
<textarea id="eventDesc" rows="3" placeholder="Brief outline of the agenda, prerequisites, deliverables, and student takeaways..." required name="eventDesc"></textarea>
</div>
<button className="btn btn-coral" type="submit" style={{ width: "100%", justifyContent: "center", padding: "11px", fontSize: "13.5px" }}>
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>Broadcast Activity Live to Website
                  </button>
</form>
</div>
</div>

<div className={"studio-form-pane" + (p.studioPane === "pane-upload-resource" ? " active" : "")} id="pane-upload-resource">
<h3 style={{ fontSize: "17px", marginBottom: "6px" }}>Upload Study Material or Repository</h3>
<p style={{ fontSize: "12.5px", color: "var(--muted)", marginBottom: "18px" }}>Share open-source code notebooks, placement guides, or presentation slides.</p>
<form id="formUploadResource">
<div className="form-group">
<label htmlFor="resTitle">Material Title *</label>
<input type="text" id="resTitle" placeholder="e.g. Computer Vision Zero-to-Hero Jupyter Notebook" required name="resTitle" />
</div>
<div className="form-group">
<label htmlFor="resCat">Resource Category *</label>
<select id="resCat" required name="resCat">
<option value="Jupyter Notebook / Code">Jupyter Notebook / Code</option>
<option value="Placement &amp; DSA Vault">Placement &amp; DSA Vault</option>
<option value="Lecture Slide Deck">Lecture Slide Deck</option>
<option value="Research Paper Summary">Research Paper Summary</option>
</select>
</div>
<div className="form-group">
<label htmlFor="resDesc">Description *</label>
<textarea id="resDesc" rows="3" placeholder="Summary of what this file or repository contains..." required name="resDesc"></textarea>
</div>
<div className="form-group">
<label htmlFor="resLink">File / Repo / Download URL</label>
<input type="text" id="resLink" placeholder="https://github.com/icem-acm/... or drive link (optional)" name="resLink" />
</div>
<button className="btn btn-green" type="submit" style={{ width: "100%", justifyContent: "center" }}>Upload &amp; Share Material</button>
</form>
</div>

<div className={"studio-form-pane" + (p.studioPane === "pane-upload-cert" ? " active" : "")} id="pane-upload-cert">
<h3 style={{ fontSize: "17px", marginBottom: "6px" }}>Issue Verifiable Student Certificate</h3>
<p style={{ fontSize: "12.5px", color: "var(--muted)", marginBottom: "18px" }}>Generate a new digitally verifiable credential with unique certificate ID for attendees.</p>
<form id="formIssueCert">
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
<div className="form-group">
<label htmlFor="certRecipName">Recipient Student Name *</label>
<input type="text" id="certRecipName" placeholder="e.g. Rahul Sharma" required name="certRecipName" />
</div>
<div className="form-group">
<label htmlFor="certRecipPrn">PRN / Roll No. *</label>
<input type="text" id="certRecipPrn" placeholder="e.g. 72149952K" required name="certRecipPrn" />
</div>
</div>
<div className="form-group">
<label htmlFor="certEventName">Event / Course Title *</label>
<input type="text" id="certEventName" placeholder="e.g. Computer Vision &amp; OpenCV Hands-on Bootcamp" required name="certEventName" />
</div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
<div className="form-group">
<label htmlFor="certGrade">Distinction / Grade *</label>
<input type="text" id="certGrade" placeholder="e.g. Grade: Distinction with Academic Honors" required name="certGrade" />
</div>
<div className="form-group">
<label htmlFor="certDateIssued">Issue Date *</label>
<input type="text" id="certDateIssued" placeholder="e.g. October 24, 2026" required name="certDateIssued" />
</div>
</div>
<button className="btn btn-blue" type="submit" style={{ width: "100%", justifyContent: "center" }}>Generate &amp; Register Certificate</button>
</form>
</div>

<div className={"studio-form-pane" + (p.studioPane === "pane-upload-achievement" ? " active" : "")} id="pane-upload-achievement">
<div hidden={p.isPublisher} className="publisher-auth-guard" style={{ padding: "18px", background: "rgba(235,94,85,0.08)", border: "1px solid rgba(235,94,85,0.25)", borderRadius: "10px", marginBottom: "16px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--coral-dark)" }}>
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
<div>
<b style={{ fontSize: "14px" }}>Publisher Access Restricted</b>
<p style={{ fontSize: "12.5px", margin: "2px 0 0 0", color: "var(--muted)" }}>Achievement publishing is restricted to the authorized Chapter Webmaster.</p>
</div>
</div>
</div>
<div hidden={!p.isPublisher} className="publisher-form-wrap">
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px", flexWrap: "wrap", gap: "8px" }}>
<div>
<h3 style={{ fontSize: "17px", marginBottom: "4px" }}>Add Student Achievement / Recognition</h3>
<p style={{ fontSize: "12.5px", color: "var(--muted)" }}>Showcase student hackathon victories, publications, and competition recognitions on the website.</p>
</div>
<span style={{ fontSize: "11px", fontWeight: "700", background: "var(--blue-soft)", color: "var(--blue)", padding: "4px 10px", borderRadius: "20px", letterSpacing: "0.4px" }}>WEBMASTER CONSOLE</span>
</div>
<form id="formUploadAchievement">
<div className="form-group">
<label htmlFor="achieveTitle">Achievement Title *</label>
<input type="text" id="achieveTitle" placeholder="e.g. 1st Place — HackICEM 2026" required name="achieveTitle" />
</div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
<div className="form-group">
<label htmlFor="achieveBadge">Recognition Category *</label>
<select id="achieveBadge" required name="achieveBadge">
<option value="Hackathon">Hackathon</option>
<option value="Publication">Publication</option>
<option value="Competition">Competition</option>
<option value="Internship">Internship</option>
<option value="Open Source">Open Source</option>
<option value="Coding Contest">Coding Contest</option>
<option value="Academic Merit">Academic Merit</option>
</select>
</div>
<div className="form-group">
<label htmlFor="achieveWho">Student(s) / Batch / Cohort *</label>
<input type="text" id="achieveWho" placeholder="e.g. Final Year, AI &amp; DS or Team Verdant" required name="achieveWho" />
</div>
</div>
<div className="form-group">
<label htmlFor="achieveDesc">Project &amp; Win Summary *</label>
<textarea id="achieveDesc" rows="3" placeholder="Brief outline of the problem solved, team members, prize won, or recognition received..." required name="achieveDesc"></textarea>
</div>
<div className="form-group">
<label htmlFor="achieveLink">Verification Link / News URL (Optional)</label>
<input type="text" id="achieveLink" placeholder="https://... (optional certificate or news link)" name="achieveLink" />
</div>
<button className="btn btn-blue" type="submit" style={{ width: "100%", justifyContent: "center", padding: "11px" }}>
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg>Publish Achievement Live
                  </button>
</form>
</div>
</div>

<div className={"studio-form-pane" + (p.studioPane === "pane-upload-gallery" ? " active" : "")} id="pane-upload-gallery">
<div hidden={p.isPublisher} className="publisher-auth-guard" style={{ padding: "18px", background: "rgba(235,94,85,0.08)", border: "1px solid rgba(235,94,85,0.25)", borderRadius: "10px", marginBottom: "16px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--coral-dark)" }}>
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
<div>
<b style={{ fontSize: "14px" }}>Publisher Access Restricted</b>
<p style={{ fontSize: "12.5px", margin: "2px 0 0 0", color: "var(--muted)" }}>Gallery management is restricted to the authorized Chapter Webmaster.</p>
</div>
</div>
</div>
<div hidden={!p.isPublisher} className="publisher-form-wrap">
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px", flexWrap: "wrap", gap: "8px" }}>
<div>
<h3 style={{ fontSize: "17px", marginBottom: "4px" }}>Upload Event Photograph</h3>
<p style={{ fontSize: "12.5px", color: "var(--muted)" }}>Add memorable moments and workshop photos to the official chapter gallery.</p>
</div>
<span style={{ fontSize: "11px", fontWeight: "700", background: "var(--blue-soft)", color: "var(--blue)", padding: "4px 10px", borderRadius: "20px", letterSpacing: "0.4px" }}>WEBMASTER CONSOLE</span>
</div>
<form id="formUploadGallery">
<div className="form-group">
<label htmlFor="galleryCaption">Photo Caption / Activity Title *</label>
<input type="text" id="galleryCaption" placeholder="e.g. HackICEM 2026 — overnight build session" required name="galleryCaption" />
</div>
<div className="form-group">
<label htmlFor="galleryTag">Event Category</label>
<select id="galleryTag" name="galleryTag">
<option value="Hackathon">Hackathon</option>
<option value="Workshop">Workshop</option>
<option value="Seminar">Seminar</option>
<option value="Coding Contest">Coding Contest</option>
<option value="Induction Meet">Induction Meet</option>
</select>
</div>
<div className="form-group">
<label htmlFor="galleryImage">Photograph Image *</label>
<div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
<input type="text" id="galleryImage" placeholder="https://images.unsplash.com/... (or choose file / preset below)" style={{ flex: "1" }} required name="galleryImage" />
<input type="file" id="galleryImageFile" accept="image/*" style={{ display: "none" }} name="galleryImageFile" />
<button className="btn btn-outline btn-sm" type="button" id="btnUploadGalleryFile" style={{ whiteSpace: "nowrap", padding: "9px 12px", fontSize: "12px" }}>
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "4px", verticalAlign: "-2px" }}><rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>Browse File
                      </button>
</div>
<div style={{ display: "flex", gap: "6px", marginTop: "8px", flexWrap: "wrap", alignItems: "center" }}>
<span style={{ fontSize: "11px", color: "var(--muted)", marginRight: "2px" }}>Quick Samples:</span>
<button className="btn btn-outline btn-sm preset-gallery-btn" type="button" data-img="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&amp;w=600&amp;auto=format&amp;fit=crop" style={{ padding: "3px 8px", fontSize: "11px" }}>Teams Coding</button>
<button className="btn btn-outline btn-sm preset-gallery-btn" type="button" data-img="https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&amp;w=600&amp;auto=format&amp;fit=crop" style={{ padding: "3px 8px", fontSize: "11px" }}>Workshop Collaboration</button>
<button className="btn btn-outline btn-sm preset-gallery-btn" type="button" data-img="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&amp;w=600&amp;auto=format&amp;fit=crop" style={{ padding: "3px 8px", fontSize: "11px" }}>Git Session</button>
<button className="btn btn-outline btn-sm preset-gallery-btn" type="button" data-img="https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&amp;w=600&amp;auto=format&amp;fit=crop" style={{ padding: "3px 8px", fontSize: "11px" }}>Speaker Talk</button>
</div>
<div hidden={!p.images.galleryImage} id="galleryImagePreviewWrap" style={{ marginTop: "10px", height: "120px", borderRadius: "8px", overflow: "hidden", background: "#0d121f", position: "relative" }}>
<img src={p.images.galleryImage || undefined} id="galleryImagePreview" alt="Gallery preview" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
<span style={{ position: "absolute", bottom: "6px", right: "8px", background: "rgba(0,0,0,0.6)", color: "#fff", fontSize: "10px", padding: "2px 6px", borderRadius: "4px" }}>Live Preview</span>
</div>
</div>
<button className="btn btn-coral" type="submit" style={{ width: "100%", justifyContent: "center", padding: "11px" }}>
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>Publish Photo to Gallery
                  </button>
</form>
</div>
</div>

<div className={"studio-form-pane" + (p.studioPane === "pane-upload-report" ? " active" : "")} id="pane-upload-report">
<div hidden={p.isPublisher} className="publisher-auth-guard" style={{ padding: "18px", background: "rgba(235,94,85,0.08)", border: "1px solid rgba(235,94,85,0.25)", borderRadius: "10px", marginBottom: "16px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--coral-dark)" }}>
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
<div>
<b style={{ fontSize: "14px" }}>Publisher Access Restricted</b>
<p style={{ fontSize: "12.5px", margin: "2px 0 0 0", color: "var(--muted)" }}>Event report publishing is restricted to the authorized Chapter Webmaster.</p>
</div>
</div>
</div>
<div hidden={!p.isPublisher} className="publisher-form-wrap">
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px", flexWrap: "wrap", gap: "8px" }}>
<div>
<h3 style={{ fontSize: "17px", marginBottom: "4px" }}>Publish Post-Event Report</h3>
<p style={{ fontSize: "12.5px", color: "var(--muted)" }}>Catalogue official event summaries, attendee metrics, and proceedings.</p>
</div>
<span style={{ fontSize: "11px", fontWeight: "700", background: "var(--blue-soft)", color: "var(--blue)", padding: "4px 10px", borderRadius: "20px", letterSpacing: "0.4px" }}>WEBMASTER CONSOLE</span>
</div>
<form id="formUploadReport">
<div className="form-group">
<label htmlFor="reportTitle">Report Title *</label>
<input type="text" id="reportTitle" placeholder="e.g. HackICEM 2026 — Post-Event Report" required name="reportTitle" />
</div>
<div className="form-group">
<label htmlFor="reportMeta">Event Metrics / Snapshot *</label>
<input type="text" id="reportMeta" placeholder="e.g. 42 teams · April 2026 · Auditorium" required name="reportMeta" />
</div>
<div className="form-group">
<label htmlFor="reportDesc">Summary &amp; Key Highlights *</label>
<textarea id="reportDesc" rows="3" placeholder="Brief outline of event attendance, speaker sessions, winning teams, and learning outcomes..." required name="reportDesc"></textarea>
</div>
<div className="form-group">
<label htmlFor="reportLink">Report Document / PDF URL (or Request Email)</label>
<input type="text" id="reportLink" placeholder="https://... drive link or leave blank for official chapter email request" name="reportLink" />
</div>
<button className="btn btn-green" type="submit" style={{ width: "100%", justifyContent: "center", padding: "11px" }}>
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>Publish Event Report
                  </button>
</form>
</div>

<div className={"studio-form-pane" + (p.studioPane === "pane-upload-completed" ? " active" : "")} id="pane-upload-completed">
<div hidden={p.isPublisher} className="publisher-auth-guard" style={{ padding: "18px", background: "rgba(235,94,85,0.08)", border: "1px solid rgba(235,94,85,0.25)", borderRadius: "10px", marginBottom: "16px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--coral-dark)" }}>
<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
<div>
<b style={{ fontSize: "14px" }}>Publisher Access Restricted</b>
<p style={{ fontSize: "12.5px", margin: "2px 0 0 0", color: "var(--muted)" }}>Chapter history and completed activity logging is restricted to the authorized Chapter Webmaster.</p>
</div>
</div>
</div>
<div hidden={!p.isPublisher} className="publisher-form-wrap">
<div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "14px", flexWrap: "wrap", gap: "8px" }}>
<div>
<h3 style={{ fontSize: "17px", marginBottom: "4px" }}>Record Completed Activity (Chapter History)</h3>
<p style={{ fontSize: "12.5px", color: "var(--muted)" }}>Add archived events, workshops, and milestones to the chapter history timeline.</p>
</div>
<span style={{ fontSize: "11px", fontWeight: "700", background: "var(--blue-soft)", color: "var(--blue)", padding: "4px 10px", borderRadius: "20px", letterSpacing: "0.4px" }}>WEBMASTER CONSOLE</span>
</div>
<form id="formUploadCompleted">
<div className="form-group">
<label htmlFor="compTitle">Activity Name &amp; Format *</label>
<input type="text" id="compTitle" placeholder="e.g. Git &amp; GitHub for Beginners — Workshop" required name="compTitle" />
</div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
<div className="form-group">
<label htmlFor="compDate">Completed Month &amp; Year *</label>
<input type="text" id="compDate" placeholder="e.g. Aug 2026" required name="compDate" />
</div>
<div className="form-group">
<label htmlFor="compType">Activity Classification *</label>
<select id="compType" required name="compType">
<option value="Workshop">Workshop</option>
<option value="Hackathon">Hackathon</option>
<option value="Competition">Competition</option>
<option value="Seminar">Seminar</option>
<option value="Hands-on Bootcamp">Hands-on Bootcamp</option>
<option value="Induction Meet">Induction Meet</option>
</select>
</div>
</div>
<div className="form-group">
<label htmlFor="compDesc">Summary &amp; Deliverables *</label>
<textarea id="compDesc" rows="3" placeholder="Brief outline of topics covered, attendance count, student engagement, and key takeaways..." required name="compDesc"></textarea>
</div>
<button className="btn btn-blue" type="submit" style={{ width: "100%", justifyContent: "center", padding: "11px" }}>
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>Archive to Chapter History Timeline
                  </button>
</form>
</div>
</div>
</div>
<div className="studio-manager-card">
<h3>
<span>Live Uploads Manager</span>
<span style={{ fontSize: "12px", fontWeight: "600", color: "var(--blue)" }} id="totalUploadedCount">{p.uploadCount}</span>
</h3>
<p style={{ fontSize: "13px", color: "var(--muted)", marginBottom: "16px" }}>
              Manage the content you have uploaded. Deleting an item removes it in real-time from the student user view.
            </p>
<div className="uploaded-items-list" id="uploadedItemsList"><UploadList portal={p} /></div>
</div>
</div>
</div>
</div>
</section>
)}

{p.isPublisher && p.tab === "webmaster" && (
<section className={"tab-pane" + (p.tab === "webmaster" ? " active" : "")} id="tab-webmaster">

<div hidden={!p.isPublisher} id="webmasterStudioView">
<div className="dash-section-head">
<div>
<span className="eyebrow" style={{ background: "rgba(245,158,11,0.12)", color: "#d97706", borderColor: "rgba(245,158,11,0.3)" }}><span className="dot" style={{ background: "#f59e0b" }}></span> Exclusive Webmaster Studio</span>
<h2>Public Website Content Management System (CMS)</h2>
</div>
<div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
<div className="webmaster-publisher-badge">
<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
              Webmaster: <span id="wmUserEmail">{p.session.email}</span>
</div>
<button className="btn btn-outline btn-sm" type="button" id="btnResetWebmasterDefaults">
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><polyline points="1 4 1 10 7 10"></polyline><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"></path></svg>Reset Public Site Data
            </button>
</div>
</div>
<div className="studio-layout">

<div className="studio-card">

<div className="studio-nav-tabs wm-nav-tabs">
<button aria-pressed={p.webPane === "pane-wm-event"} className={"studio-nav-tab wm-nav-tab" + (p.webPane === "pane-wm-event" ? " active" : "")} type="button" data-wm-pane="pane-wm-event"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg> 1. Upcoming Activities</button>
<button aria-pressed={p.webPane === "pane-wm-achievement"} className={"studio-nav-tab wm-nav-tab" + (p.webPane === "pane-wm-achievement" ? " active" : "")} type="button" data-wm-pane="pane-wm-achievement"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg> 2. Student Achievements</button>
<button aria-pressed={p.webPane === "pane-wm-gallery"} className={"studio-nav-tab wm-nav-tab" + (p.webPane === "pane-wm-gallery" ? " active" : "")} type="button" data-wm-pane="pane-wm-gallery"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg> 3. Photo Gallery</button>
<button aria-pressed={p.webPane === "pane-wm-report"} className={"studio-nav-tab wm-nav-tab" + (p.webPane === "pane-wm-report" ? " active" : "")} type="button" data-wm-pane="pane-wm-report"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg> 4. Event Reports</button>
<button aria-pressed={p.webPane === "pane-wm-completed"} className={"studio-nav-tab wm-nav-tab" + (p.webPane === "pane-wm-completed" ? " active" : "")} type="button" data-wm-pane="pane-wm-completed"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg> 5. Chapter History</button>
<button aria-pressed={p.webPane === "pane-wm-notice"} className={"studio-nav-tab wm-nav-tab" + (p.webPane === "pane-wm-notice" ? " active" : "")} type="button" data-wm-pane="pane-wm-notice"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg> 6. Notices &amp; Circulars</button>
</div>

<div className={"studio-form-pane wm-form-pane" + (p.webPane === "pane-wm-event" ? " active" : "")} id="pane-wm-event">
<div style={{ marginBottom: "16px" }}>
<h3 style={{ fontSize: "17px", margin: "0 0 4px" }}>Post Upcoming Activity</h3>
<p style={{ fontSize: "12.5px", color: "var(--muted)" }}>Publish upcoming workshops, hackathons, and technical bootcamps to the public website with registration links and event poster images.</p>
</div>
<form id="formWmUploadEvent">
<div className="form-group">
<label htmlFor="wmEventTitle">Activity Name / Event Title *</label>
<input type="text" id="wmEventTitle" placeholder="e.g. Generative AI &amp; LLM Application Architecture Bootcamp" required name="wmEventTitle" />
</div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
<div className="form-group">
<label htmlFor="wmEventActivityType">Activity Type *</label>
<select id="wmEventActivityType" required name="wmEventActivityType">
<option value="Hands-on Workshop">Hands-on Workshop</option>
<option value="Hackathon">Hackathon</option>
<option value="Expert Talk">Expert Talk</option>
<option value="Technical Seminar">Technical Seminar</option>
<option value="Hands-on Bootcamp">Hands-on Bootcamp</option>
<option value="Project Exhibition">Project Exhibition</option>
<option value="Induction Meet">Induction Meet</option>
</select>
</div>
<div className="form-group">
<label htmlFor="wmEventDate">Date &amp; Time *</label>
<input type="date" id="wmEventDate" placeholder="e.g. November 15, 2026 • 10:00 AM IST" required name="wmEventDate" />
</div>
</div>
<div className="form-group">
<label htmlFor="wmEventRegLink">Registration Link (URL) *</label>
<input type="text" id="wmEventRegLink" placeholder="e.g. https://forms.gle/xyz or https://unstop.com/o/icem-acm" required name="wmEventRegLink" />
</div>
<div className="form-group">
<label htmlFor="wmEventImage">Event Poster / Cover Image *</label>
<input type="text" id="wmEventImage" placeholder="Paste image URL or choose preset / upload below" required name="wmEventImage" />
<div style={{ display: "flex", gap: "8px", marginTop: "8px", flexWrap: "wrap", alignItems: "center" }}>
<label className="btn btn-outline btn-sm" style={{ cursor: "pointer", margin: "0" }}>
<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "4px", verticalAlign: "-2px" }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>Upload Image File
                      <input type="file" id="wmEventFile" accept="image/*" style={{ display: "none" }} name="wmEventFile" />
</label>
<span style={{ fontSize: "11px", color: "var(--faint)" }}>Presets:</span>
<button className="btn btn-outline btn-sm" type="button" data-wm-event-preset="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&amp;fit=crop&amp;w=1000&amp;q=80">Workshop</button>
<button className="btn btn-outline btn-sm" type="button" data-wm-event-preset="https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&amp;fit=crop&amp;w=1000&amp;q=80">Hackathon</button>
<button className="btn btn-outline btn-sm" type="button" data-wm-event-preset="https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&amp;fit=crop&amp;w=1000&amp;q=80">AI / Code</button>
</div>
<div hidden={!p.images.wmEventImage} id="wmEventImgPreview" style={{ marginTop: "10px", borderRadius: "8px", overflow: "hidden", border: "1px solid var(--line)", maxHeight: "160px" }}>
<img src={p.images.wmEventImage || undefined} alt="Event Preview" style={{ width: "100%", height: "140px", objectFit: "cover" }} />
</div>
</div>
<div className="form-group">
<label htmlFor="wmEventDesc">Activity Description &amp; Agenda *</label>
<textarea id="wmEventDesc" rows="3" placeholder="Overview of topics, prerequisites, key speakers, evaluation criteria, and take-aways..." required name="wmEventDesc"></textarea>
</div>
<button className="btn btn-blue" type="submit" style={{ width: "100%", justifyContent: "center", padding: "12px", fontWeight: "700" }}>
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>Publish Activity to Public Events Page
                </button>
</form>
</div>

<div className={"studio-form-pane wm-form-pane" + (p.webPane === "pane-wm-achievement" ? " active" : "")} id="pane-wm-achievement">
<div style={{ marginBottom: "16px" }}>
<h3 style={{ fontSize: "17px", margin: "0 0 4px" }}>Add Student Achievement / Win</h3>
<p style={{ fontSize: "12.5px", color: "var(--muted)" }}>Post awards, national hackathon podiums, research papers, and competition achievements to the public achievements portal.</p>
</div>
<form id="formWmUploadAchievement">
<div className="form-group">
<label htmlFor="wmAchTitle">Achievement / Award Title *</label>
<input type="text" id="wmAchTitle" placeholder="e.g. 1st Place Winners - Smart India Hackathon 2026 (SIH Grand Finale)" required name="wmAchTitle" />
</div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
<div className="form-group">
<label htmlFor="wmAchCategory">Category Badge *</label>
<select id="wmAchCategory" required name="wmAchCategory">
<option value="National Hackathon Winner">National Hackathon Winner</option>
<option value="Research &amp; Patent">Research &amp; Patent</option>
<option value="Open Source Contributor">Open Source Contributor</option>
<option value="Competitive Programming">Competitive Programming</option>
<option value="Industry Innovation Award">Industry Innovation Award</option>
<option value="ACM Student Recognition">ACM Student Recognition</option>
</select>
</div>
<div className="form-group">
<label htmlFor="wmAchStudent">Recipient Student / Team Cohort *</label>
<input type="text" id="wmAchStudent" placeholder="e.g. Team NeuralCraft (BE AI &amp; DS)" required name="wmAchStudent" />
</div>
</div>
<div className="form-group">
<label htmlFor="wmAchSummary">Achievement Summary &amp; Highlights *</label>
<textarea id="wmAchSummary" rows="3" placeholder="Brief outline of the accomplishment, technology stack, problem solved, and recognition received..." required name="wmAchSummary"></textarea>
</div>
<div className="form-group">
<label htmlFor="wmAchLink">Verification / Credential URL (Optional)</label>
<input type="text" id="wmAchLink" placeholder="e.g. https://linkedin.com/posts/... or https://github.com/..." name="wmAchLink" />
</div>
<button className="btn btn-blue" type="submit" style={{ width: "100%", justifyContent: "center", padding: "12px", fontWeight: "700" }}>
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg>Publish Achievement to Public Achievements Page
                </button>
</form>
</div>

<div className={"studio-form-pane wm-form-pane" + (p.webPane === "pane-wm-gallery" ? " active" : "")} id="pane-wm-gallery">
<div style={{ marginBottom: "16px" }}>
<h3 style={{ fontSize: "17px", margin: "0 0 4px" }}>Upload Event Photograph</h3>
<p style={{ fontSize: "12.5px", color: "var(--muted)" }}>Add high-resolution event moments and workshop photography to the public photo showcase.</p>
</div>
<form id="formWmUploadGallery">
<div className="form-group">
<label htmlFor="wmGalCaption">Photo Caption / Moment Title *</label>
<input type="text" id="wmGalCaption" placeholder="e.g. Students developing autonomous agents during GenAI Bootcamp" required name="wmGalCaption" />
</div>
<div className="form-group">
<label htmlFor="wmGalCategory">Activity / Event Tag *</label>
<input type="text" id="wmGalCategory" placeholder="e.g. GenAI Bootcamp 2026, Induction Ceremony, SIH Hackathon" required name="wmGalCategory" />
</div>
<div className="form-group">
<label htmlFor="wmGalImage">Photograph Image *</label>
<input type="text" id="wmGalImage" placeholder="Paste image URL or choose preset / upload below" required name="wmGalImage" />
<div style={{ display: "flex", gap: "8px", marginTop: "8px", flexWrap: "wrap", alignItems: "center" }}>
<label className="btn btn-outline btn-sm" style={{ cursor: "pointer", margin: "0" }}>
<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "4px", verticalAlign: "-2px" }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>Upload Photo File
                      <input type="file" id="wmGalFile" accept="image/*" style={{ display: "none" }} name="wmGalFile" />
</label>
<span style={{ fontSize: "11px", color: "var(--faint)" }}>Presets:</span>
<button className="btn btn-outline btn-sm" type="button" data-wm-gallery-preset="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&amp;fit=crop&amp;w=1000&amp;q=80">Lab</button>
<button className="btn btn-outline btn-sm" type="button" data-wm-gallery-preset="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&amp;fit=crop&amp;w=1000&amp;q=80">Collaboration</button>
<button className="btn btn-outline btn-sm" type="button" data-wm-gallery-preset="https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&amp;fit=crop&amp;w=1000&amp;q=80">Auditorium</button>
</div>
<div hidden={!p.images.wmGalImage} id="wmGalImgPreview" style={{ marginTop: "10px", borderRadius: "8px", overflow: "hidden", border: "1px solid var(--line)", maxHeight: "160px" }}>
<img src={p.images.wmGalImage || undefined} alt="Gallery Preview" style={{ width: "100%", height: "140px", objectFit: "cover" }} />
</div>
</div>
<button className="btn btn-blue" type="submit" style={{ width: "100%", justifyContent: "center", padding: "12px", fontWeight: "700" }}>
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect><circle cx="9" cy="9" r="2"></circle><path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path></svg>Publish Photograph to Public Gallery
                </button>
</form>
</div>

<div className={"studio-form-pane wm-form-pane" + (p.webPane === "pane-wm-report" ? " active" : "")} id="pane-wm-report">
<div style={{ marginBottom: "16px" }}>
<h3 style={{ fontSize: "17px", margin: "0 0 4px" }}>Publish Official Event Report</h3>
<p style={{ fontSize: "12.5px", color: "var(--muted)" }}>Publish verified executive documentation, statistics, and outcomes for completed chapter events.</p>
</div>
<form id="formWmUploadReport">
<div className="form-group">
<label htmlFor="wmRepTitle">Event Name / Report Title *</label>
<input type="text" id="wmRepTitle" placeholder="e.g. Deep Learning on Cloud: Official Outcomes &amp; Participant Metric Report" required name="wmRepTitle" />
</div>
<div className="form-group">
<label htmlFor="wmRepMetrics">Key Metrics &amp; Engagement Stats *</label>
<input type="text" id="wmRepMetrics" placeholder="e.g. 142 Active Attendees • 18 Hands-on Projects • 3 Industry Judges" required name="wmRepMetrics" />
</div>
<div className="form-group">
<label htmlFor="wmRepSummary">Executive Summary &amp; Outcomes *</label>
<textarea id="wmRepSummary" rows="3" placeholder="Summary of event execution, faculty coordination, student learning outcomes, and deliverables..." required name="wmRepSummary"></textarea>
</div>
<div className="form-group">
<label htmlFor="wmRepLink">Download Report Document Link / PDF URL *</label>
<input type="text" id="wmRepLink" placeholder="e.g. https://drive.google.com/file/... or mailto:deep.biswas@indiraicem.ac.in" required name="wmRepLink" />
</div>
<button className="btn btn-blue" type="submit" style={{ width: "100%", justifyContent: "center", padding: "12px", fontWeight: "700" }}>
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>Publish Event Report to Public Page
                </button>
</form>
</div>

<div className={"studio-form-pane wm-form-pane" + (p.webPane === "pane-wm-completed" ? " active" : "")} id="pane-wm-completed">
<div style={{ marginBottom: "16px" }}>
<h3 style={{ fontSize: "17px", margin: "0 0 4px" }}>Record Completed Activity / Chapter Milestone</h3>
<p style={{ fontSize: "12.5px", color: "var(--muted)" }}>Add completed chapter milestones, conclaves, and historical events to the public Chapter History timeline.</p>
</div>
<form id="formWmUploadCompleted">
<div className="form-group">
<label htmlFor="wmCompTitle">Completed Activity / Milestone Title *</label>
<input type="text" id="wmCompTitle" placeholder="e.g. ACM Student Chapter Inauguration &amp; Charter Conferment Conclave" required name="wmCompTitle" />
</div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
<div className="form-group">
<label htmlFor="wmCompDate">Date Conducted / Completed *</label>
<input type="text" id="wmCompDate" placeholder="e.g. October 14, 2026" required name="wmCompDate" />
</div>
<div className="form-group">
<label htmlFor="wmCompType">Activity Category *</label>
<select id="wmCompType" required name="wmCompType">
<option value="Inauguration &amp; Charter">Inauguration &amp; Charter</option>
<option value="Technical Workshop">Technical Workshop</option>
<option value="Hackathon">Hackathon</option>
<option value="Competition">Competition</option>
<option value="Seminar">Seminar</option>
<option value="Hands-on Bootcamp">Hands-on Bootcamp</option>
<option value="Induction Meet">Induction Meet</option>
</select>
</div>
</div>
<div className="form-group">
<label htmlFor="wmCompDesc">Summary &amp; Deliverables *</label>
<textarea id="wmCompDesc" rows="3" placeholder="Brief outline of topics covered, attendance count, student engagement, and key takeaways..." required name="wmCompDesc"></textarea>
</div>
<button className="btn btn-blue" type="submit" style={{ width: "100%", justifyContent: "center", padding: "12px", fontWeight: "700" }}>
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>Archive to Chapter History Timeline
                </button>
</form>
</div>

<div className={"studio-form-pane wm-form-pane" + (p.webPane === "pane-wm-notice" ? " active" : "")} id="pane-wm-notice">
<div style={{ marginBottom: "16px" }}>
<h3 style={{ fontSize: "17px", margin: "0 0 4px" }}>Publish Official Executive Notice / Circular</h3>
<p style={{ fontSize: "12.5px", color: "var(--muted)" }}>Publish department circulars, meeting notices, or executive decrees to the public website and portal notices board.</p>
</div>
<form id="formWmUploadNotice">
<div className="form-group">
<label htmlFor="wmNoticeTitle">Circular Subject / Title *</label>
<input type="text" id="wmNoticeTitle" placeholder="e.g. Schedule for Machine Learning Hands-on Bootcamp" required name="wmNoticeTitle" />
</div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
<div className="form-group">
<label htmlFor="wmNoticeCat">Notice Category *</label>
<select id="wmNoticeCat" required name="wmNoticeCat">
<option value="Department Circular">Department Circular</option>
<option value="Workshop &amp; Labs">Workshop &amp; Labs</option>
<option value="Hackathon Alert">Hackathon Alert</option>
<option value="Academic Memo">Academic Memo</option>
<option value="Placement Drive">Placement Drive</option>
</select>
</div>
<div className="form-group">
<label htmlFor="wmNoticeRef">Reference Code</label>
<input type="text" id="wmNoticeRef" placeholder="e.g. ICEM/AIDS/ACM/2026-27/004" name="wmNoticeRef" />
</div>
</div>
<div className="form-group">
<label htmlFor="wmNoticeIssuer">Issued By (Office Bearer / HOD) *</label>
<input defaultValue={p.session.name} type="text" id="wmNoticeIssuer" placeholder="e.g. Deep Biswas (Web - Master)" required name="wmNoticeIssuer" />
</div>
<div className="form-group">
<label htmlFor="wmNoticeBody">Notice Content / Instructions *</label>
<textarea id="wmNoticeBody" rows="4" placeholder="Enter the official decree, details, schedule, or eligibility criteria..." required name="wmNoticeBody"></textarea>
</div>
<button className="btn btn-blue" type="submit" style={{ width: "100%", justifyContent: "center", padding: "12px", fontWeight: "700" }}>
<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "6px", verticalAlign: "-2px" }}><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path><path d="M13.73 21a2 2 0 0 1-3.46 0"></path></svg>Publish Circular to Public Portal
                </button>
</form>
</div>
</div>

<div className="studio-manager-card">
<h3>
<span>Live Public Content Manager</span>
<span style={{ fontSize: "12px", fontWeight: "700", color: "#d97706" }} id="wmTotalItemsCount">{p.webmasterCount}</span>
</h3>
<p style={{ fontSize: "13px", color: "var(--muted)", marginBottom: "14px" }}>
              Manage and monitor content currently published on public pages. Deleting an item removes it in real-time from the public website via live BroadcastChannel sync.
            </p>

<div style={{ display: "flex", gap: "6px", marginBottom: "14px", flexWrap: "wrap" }} id="wmManagerFilterPills">
<button aria-pressed={p.managerFilter === "all"} className={"btn btn-outline btn-sm wm-filter-pill" + (p.managerFilter === "all" ? " active" : "")} type="button" data-wm-filter="all" style={{ padding: "3px 10px", fontSize: "11px" }}>All (<span id="cntFilterAll">{p.webmasterCount}</span>)</button>
<button aria-pressed={p.managerFilter === "events"} className={"btn btn-outline btn-sm wm-filter-pill" + (p.managerFilter === "events" ? " active" : "")} type="button" data-wm-filter="events" style={{ padding: "3px 10px", fontSize: "11px" }}>Upcoming Events (<span id="cntFilterEvents">{p.content.events.length}</span>)</button>
<button aria-pressed={p.managerFilter === "achievements"} className={"btn btn-outline btn-sm wm-filter-pill" + (p.managerFilter === "achievements" ? " active" : "")} type="button" data-wm-filter="achievements" style={{ padding: "3px 10px", fontSize: "11px" }}>Achievements (<span id="cntFilterAch">{p.content.achievements.length}</span>)</button>
<button aria-pressed={p.managerFilter === "gallery"} className={"btn btn-outline btn-sm wm-filter-pill" + (p.managerFilter === "gallery" ? " active" : "")} type="button" data-wm-filter="gallery" style={{ padding: "3px 10px", fontSize: "11px" }}>Gallery (<span id="cntFilterGal">{p.content.gallery.length}</span>)</button>
<button aria-pressed={p.managerFilter === "reports"} className={"btn btn-outline btn-sm wm-filter-pill" + (p.managerFilter === "reports" ? " active" : "")} type="button" data-wm-filter="reports" style={{ padding: "3px 10px", fontSize: "11px" }}>Reports (<span id="cntFilterRep">{p.content.reports.length}</span>)</button>
<button aria-pressed={p.managerFilter === "completed"} className={"btn btn-outline btn-sm wm-filter-pill" + (p.managerFilter === "completed" ? " active" : "")} type="button" data-wm-filter="completed" style={{ padding: "3px 10px", fontSize: "11px" }}>History (<span id="cntFilterComp">{p.content.completed.length}</span>)</button>
<button aria-pressed={p.managerFilter === "notices"} className={"btn btn-outline btn-sm wm-filter-pill" + (p.managerFilter === "notices" ? " active" : "")} type="button" data-wm-filter="notices" style={{ padding: "3px 10px", fontSize: "11px" }}>Notices (<span id="cntFilterNotices">{p.content.notices.length}</span>)</button>
</div>
<div className="uploaded-items-list" id="wmLiveItemsList"><UploadList portal={p} webmaster /></div>
</div>
</div>
</div>
</section>
)}

{p.tab === "profile" && (
<section className={"tab-pane" + (p.tab === "profile" ? " active" : "")} id="tab-profile">
<div className="dash-section-head">
<div>
<span className="eyebrow"><span className="dot"></span> Member Credentials</span>
<h2>Digital Member Profile &amp; Virtual ID</h2>
<p>Official student credential verifying active affiliation with the ICEM ACM Student Chapter.</p>
</div>
</div>
<div className="profile-layout">

<div className="student-id-card-wrap">
<div className="student-id-card" id="digitalMemberCard">
<div className="id-card-header">
<div className="id-card-logo">
<div className="mark">ACM</div>
<div>
                  ICEM ACM CHAPTER
                  <div style={{ fontSize: "10px", fontWeight: "400", color: "rgba(255,255,255,0.7)" }}>Dept. of AI &amp; Data Science</div>
</div>
</div>
<div className="id-chip" title="Verified Member Microchip"></div>
</div>
<div className="id-card-body">
<div className="id-card-photo" id="profileInitials">{p.initials}</div>
<div className="id-card-details">
<div className="id-card-role" id="profileCardRole">{p.roleLabel}</div>
<h3 id="profileCardName">{p.session.name}</h3>
<div className="id-card-dept">Indira College of Engineering &amp; Management</div>
<div style={{ fontSize: "11.5px", color: "#9db4ff", marginTop: "4px" }}>ID: <span id="profileCardId">{p.memberId}</span></div>
</div>
</div>
<div className="id-card-footer">
<div>
<span>STATUS: <b style={{ color: "#0fa968" }}>ACTIVE / VERIFIED</b></span><br />
<span>ACADEMIC TERM: <b>2026–2027</b></span>
</div>
<div className="id-card-qr">
<div style={{ fontFamily: "monospace", fontSize: "9.5px", background: "rgba(255,255,255,0.12)", padding: "4px 8px", borderRadius: "4px", letterSpacing: "1px" }}>
                  VALID CHAPTER CHARTER
                </div>
</div>
</div>
</div>
<div style={{ display: "flex", gap: "10px", marginTop: "16px", flexWrap: "wrap" }}>
<button className="btn btn-outline btn-sm" type="button" id="printCardBtn"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "5px", verticalAlign: "-2px" }}><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect width="12" height="8" x="6" y="14"></rect></svg>Print / Download ID Badge</button>
<button className="btn btn-outline btn-sm" type="button" id="copyMemberIdBtn"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: "4px", verticalAlign: "-2px" }}><rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path></svg>Copy Member Code</button>
</div>
</div>

<div className="profile-details-card">
<h3>Member Entitlements &amp; Department Affiliation</h3>
<div className="profile-info-list">
<div className="profile-info-row">
<span>Institution:</span>
<span>ICEM, Pune</span>
</div>
<div className="profile-info-row">
<span>Department:</span>
<span>AI &amp; Data Science</span>
</div>
<div className="profile-info-row">
<span>Membership Status:</span>
<span style={{ color: "var(--green)", fontWeight: "700" }}>Active (Complimentary)</span>
</div>
<div className="profile-info-row">
<span>Current Portal Mode:</span>
<span id="profileSummaryMode" style={{ color: "var(--blue)", fontWeight: "700" }}>{p.isMember ? "Chapter Member" : "Student User"}</span>
</div>
<div className="profile-info-row">
<span>Registered Email:</span>
<span id="profileCardEmail">{p.session.email}</span>
</div>
<div className="profile-info-row">
<span>Charter Inclusion:</span>
<span>100% Department Cohort</span>
</div>
</div>
<div style={{ background: "var(--surface-alt)", padding: "14px", borderRadius: "8px", fontSize: "12.5px", color: "var(--muted)", marginBottom: "20px", lineHeight: "1.5" }}>
<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ verticalAlign: "-2px", marginRight: "5px" }}><polyline points="20 6 9 17 4 12"></polyline></svg><b>Privileges Granted:</b> Full participation in all 7 Activity Tracks, eligibility for hackathon prizes, voting rights in chapter general body assemblies, and official ACM chapter certificates.
          </div>
<div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
<button className="btn btn-coral btn-sm" type="button" id="profileSignOutBtn">Sign Out of Account</button>
<Link className="btn btn-outline btn-sm" href="/">Return to Public Site</Link>
</div>
</div>
</div>
</section>
)}
<ExtraPortalTools subTab={p.tab} session={p.session} triggerToast={p.notify} />
</div></main>
    </>
  );
}
