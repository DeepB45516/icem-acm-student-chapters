import Link from "next/link";
import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact | ICEM ACM Student Chapter" };

export default function ContactPage() {
  return (
    <>
      <section className="page-header">
        <div className="wrap">
          <div className="breadcrumb"><Link href="/">Home</Link> / Contact</div>
          <span className="eyebrow">We usually reply within 2 working days</span>
          <h1>Get in Touch</h1>
          <p>Questions about membership, sponsoring an event, or collaborating with the chapter? Reach out below.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap contact-grid">
          <div>
            <h2 style={{ fontSize: "22px", marginBottom: "22px" }}>Contact Details</h2>
            <div className="contact-item">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg></div>
              <div><b>Chapter Office</b><span>Dept. of AI &amp; Data Science, 4th Floor,<br />Indira College of Engineering and Management, Pune</span></div>
            </div>
            <div className="contact-item">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M4 4h16v16H4z" opacity="0" /><path d="m22 6-10 7L2 6" /><path d="M2 6h20v12H2z" /></svg></div>
              <div><b>Email</b><a href="mailto:acmstudentchapter@indiraicem.ac.in">acmstudentchapter@indiraicem.ac.in</a></div>
            </div>
            <div className="contact-item">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg></div>
              <div><b>Chapter Desk</b><a href="tel:+919881383933">+91 98813 83933</a></div>
            </div>
            <div className="contact-item">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" /></svg></div>
              <div><b>Student Coordinator</b><a href="tel:+917700024760">+91 7700 024 760</a></div>
            </div>
            <div className="contact-item">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg></div>
              <div><b>Office Hours</b><span>Mon–Fri, 2:00 PM – 5:00 PM (Chapter Room, 4th Floor)</span></div>
            </div>

            <div className="map-embed" style={{ marginTop: "28px" }}>
              <iframe loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=Indira+College+of+Engineering+and+Management,+Pune&amp;output=embed" title="ICEM campus map" />
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: "22px", marginBottom: "22px" }}>Send a Message</h2>
            <ContactForm />
          </div>
        </div>
      </section>
      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Beyond our chapter</span>
            <h2>Official ACM Resources</h2>
          </div>
          <div className="resource-link-grid">
            <a href="https://www.acm.org" target="_blank" rel="noopener" className="resource-link-card">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg></div>
              <div><h3>ACM.org ↗</h3><p>The global home of the Association for Computing Machinery.</p></div>
            </a>
            <a href="https://dl.acm.org" target="_blank" rel="noopener" className="resource-link-card">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg></div>
              <div><h3>ACM Digital Library ↗</h3><p>Research papers, journals, and proceedings from ACM's full catalog.</p></div>
            </a>
            <a href="https://www.acm.org/membership/student-membership" target="_blank" rel="noopener" className="resource-link-card">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></svg></div>
              <div><h3>ACM Student Membership ↗</h3><p>Sign up for individual ACM Global Student Membership.</p></div>
            </a>
            <a href="https://www.acm.org/special-interest-groups" target="_blank" rel="noopener" className="resource-link-card">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.6a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9c.2.63.75 1.07 1.41 1.07H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg></div>
              <div><h3>ACM Special Interest Groups ↗</h3><p>Explore SIGs across AI, security, HCI, data, and more.</p></div>
            </a>
            <a href="https://www.acm.org/chapters" target="_blank" rel="noopener" className="resource-link-card">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg></div>
              <div><h3>ACM Chapters Directory ↗</h3><p>Find and connect with other ACM Student and Professional Chapters.</p></div>
            </a>
            <a href="https://www.acm.org/education/curricula-recommendations" target="_blank" rel="noopener" className="resource-link-card">
              <div className="ic"><svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg></div>
              <div><h3>ACM Curricula Guidelines ↗</h3><p>ACM/IEEE recommendations shaping computing education worldwide.</p></div>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
