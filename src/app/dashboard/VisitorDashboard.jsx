import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function VisitorDashboard() {
  return (
    <>
      <Navbar />
      <main className="site-main">
        <section className="page-header">
          <div className="wrap">
            <h1>Visitor Dashboard</h1>
            <p>Explore ICEM ACM chapter events and find information for your visit.</p>
          </div>
        </section>
        <div className="wrap section-tight">
          <nav className="hero-actions" aria-label="Visitor resources">
            <Link href="/events/" className="btn btn-blue">Upcoming Events</Link>
            <Link href="/calendar/" className="btn btn-outline">Academic Calendar</Link>
            <Link href="/contact/" className="btn btn-outline">Contact the Chapter</Link>
          </nav>
        </div>
      </main>
    </>
  );
}
