import Link from "next/link";
import { asset } from "@/components/siteAssets";

export default function Footer() {
  return (
    <>
      <footer id="footer">
        <div className="wrap">
          <div className="footer-grid">
            <div className="footer-brand-col">
              <div className="footer-logos">
                <div className="footer-logo-card">
                  <img src={asset("indira-college-logo.png")} alt="Indira College of Engineering and Management" className="footer-logo-img" />
                </div>
                <span className="footer-logo-sep" />
                <div className="footer-logo-card">
                  <img src={asset("acm-icem-logo.png")} alt="ICEM ACM Student Chapter" className="footer-logo-img" />
                </div>
              </div>
              <div className="footer-brand-meta">
                <div className="footer-brand-title">ICEM ACM Student Chapter</div>
                <div className="footer-brand-dept">Department of Artificial Intelligence &amp; Data Science</div>
                <div className="footer-brand-college">Shree Chanakya Education Society's Indira College of Engineering &amp; Management, Pune</div>
                <div className="footer-affiliation-tags">
                  <span className="footer-badge green">AICTE Approved</span>
                  <span className="footer-badge blue">Affiliated to SPPU</span>
                  <span className="footer-badge purple">ACM International</span>
                </div>
              </div>
              <p className="footer-tagline">A student-run chapter dedicated to advancing computing as a science and profession — workshops, hackathons, and research.</p>
            </div>
            <div>
              <h4>Explore</h4>
              <ul>
                <li><Link href="/#about">About Us</Link></li>
                <li><Link href="/#events">Upcoming Events</Link></li>
                <li><Link href="/#resources">Learning Resources</Link></li>
                <li><Link href="/#team">Executive Team</Link></li>
              </ul>
            </div>
            <div>
              <h4>Get Involved</h4>
              <ul>
                <li><Link href="/membership/">Become a Member</Link></li>
                <li><Link href="/login/?tab=member">Member Portal Login</Link></li>
                <li><a href="mailto:acmstudentchapter@indiraicem.ac.in">Sponsor Events</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul>
                <li>Dept. of AI &amp; Data Science, 4th Floor</li>
                <li><a href="mailto:acmstudentchapter@indiraicem.ac.in">acmstudentchapter@indiraicem.ac.in</a></li>
                <li><a href="tel:+919881383933">+91 98813 83933</a> (Chapter Desk)</li>
                <li><a href="tel:+917700024760">+91 7700 024 760</a> (Student Coordinator)</li>
              </ul>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 ICEM ACM Student Chapter. All rights reserved.</span>
            <span>Built by chapter members, for chapter members.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
