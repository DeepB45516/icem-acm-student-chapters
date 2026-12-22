import Link from "next/link";
import { AchievementCards, EventGallery, EventReports } from "@/components/AchievementContent";
import DashboardLink from "@/components/DashboardLink";

export const metadata = { title: "Achievements | ICEM ACM Student Chapter" };

export default function AchievementsPage() {
  return (
    <>
      <section className="page-header">
        <div className="wrap">
          <div className="breadcrumb"><Link href="/">Home</Link> / Achievements</div>
          <span className="eyebrow">Recognitions · Photos · Reports</span>
          <h1>Student Achievements &amp; Event Reports</h1>
          <p>A record of what our members have won, built, and published — alongside photographs and reports from past chapter events.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Wins &amp; recognitions</span>
            <h2>Student Achievements</h2>
          </div>
          <AchievementCards />
        </div>
      </section>
      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">In pictures</span>
            <h2>Event Photo Gallery</h2>
          </div>
          <EventGallery />
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Documentation</span>
            <h2>Event Reports</h2>
          </div>
          <EventReports />
          <p style={{ color: "var(--muted)", fontSize: "13.5px", marginTop: "20px" }}>Signed-in members can access full event reports, attendance sheets, and photo archives directly from the <DashboardLink allowVisitors={false} showTextWhenSignedOut style={{ color: "var(--blue)", fontWeight: "600" }}>Member Dashboard</DashboardLink>.</p>
        </div>
      </section>
    </>
  );
}
