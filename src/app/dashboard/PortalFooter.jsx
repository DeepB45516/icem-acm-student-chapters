import { asset } from "@/components/siteAssets";
import { SelectedNotice } from "./PortalContent";

export default function PortalFooter({ portal: p }) {
  return (
    <>
<div role="dialog" aria-modal="true" aria-hidden={!(p.modal === "noticeModal")} className={"modal-overlay" + (p.modal === "noticeModal" ? " open" : "")} id="noticeModal" aria-label="Chapter announcement">
<div className="modal-window">
<button className="modal-close" type="button" id="closeModalBtn" aria-label="Close dialog">×</button>
<div className="notice-tag" style={{ marginBottom: "12px" }}>Official Inception Letter</div>
<h2 style={{ fontSize: "22px", marginBottom: "12px" }}>ICEM ACM Student Chapter Announcement</h2>
<div style={{ fontSize: "14px", color: "var(--muted)", lineHeight: "1.6", display: "flex", flexDirection: "column", gap: "14px" }}>
<p><b>Dear Students,</b></p>
<p>
        Heartiest congratulations to the following students who have been selected for various positions of the ICEM ACM Student Chapter under the Department of Artificial Intelligence &amp; Data Science:
      </p>
<div style={{ background: "var(--surface-alt)", padding: "14px 18px", borderRadius: "8px", border: "1px solid var(--line)" }}>
<ul style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "13.5px", color: "var(--ink)" }}>
<li><b>Chair:</b> Parth Sawant</li>
<li><b>Vice Chair:</b> Samruddhi Morde</li>
<li><b>Secretary:</b> Aaditya Topare</li>
<li><b>Web - Master:</b> Biswas Deep</li>
<li><b>Treasurer:</b> Shridhar Kumbhar</li>
<li><b>Membership Chair:</b> Khushi Umathe</li>
</ul>
</div>
<p>
        The above positions have been finalized in consultation with the HOD and all faculty members of our department, considering the students' interest, participation, and willingness to contribute to the ICEM ACM Student Chapter.
      </p>
<p>
        All other students in this department will be recognized as <b>ACM Members</b> and will be an important part of chapter activities. Your participation, ideas, and support will be equally valuable in making the chapter successful.
      </p>
<p>
        Let us work together, learn together, innovate together, and make our ICEM ACM Chapter a great success!
      </p>
<div style={{ marginTop: "8px", borderTop: "1px solid var(--line)", paddingTop: "12px" }}>
<p style={{ color: "var(--ink)", fontWeight: "600" }}>Regards,<br />Dr Manjusha Tatiya (HOD) &amp; Dr. S. D. Babar (Chapter Coordinator &amp; Financer)</p>
<p style={{ fontSize: "12.5px", color: "var(--faint)" }}>Dept. of Artificial Intelligence &amp; Data Science, ICEM Pune</p>
</div>
</div>
<div style={{ marginTop: "20px", textAlign: "right" }}>
<button className="btn btn-coral btn-sm" type="button" id="closeModalOkBtn">Got it, Thanks!</button>
</div>
</div>
</div>
<div role="dialog" aria-modal="true" aria-hidden={!(p.modal === "pitchModal")} className={"modal-overlay" + (p.modal === "pitchModal" ? " open" : "")} id="pitchModal" aria-label="Pitch an event">
<div className="modal-window">
<button className="modal-close" type="button" id="closePitchModalBtn" aria-label="Close dialog">×</button>
<div className="eyebrow" style={{ marginBottom: "10px" }}><span className="dot"></span> Student Innovation</div>
<h2 style={{ fontSize: "22px", marginBottom: "8px" }}>Pitch an Event or Workshop</h2>
<p style={{ fontSize: "13.5px", color: "var(--muted)", marginBottom: "18px" }}>
      Have an idea for a hands-on session, seminar, or competition? Submit your outline directly to the Chapter Executive Council.
    </p>
<form id="pitchForm">
<div className="form-group">
<label htmlFor="pitchTitle">Proposal / Workshop Title *</label>
<input type="text" id="pitchTitle" placeholder="e.g. Deep Dive into Fine-tuning Open LLMs with LoRA" required name="pitchTitle" />
</div>
<div className="form-group">
<label htmlFor="pitchTrack">Target Track *</label>
<select id="pitchTrack" required name="pitchTrack">
<option value="Technical Workshops">Technical Workshops</option>
<option value="Coding Competitions">Coding Competitions</option>
<option value="AI/ML Hackathons">AI/ML Hackathons</option>
<option value="Expert Talks">Expert Talks</option>
<option value="Research Activities">Research Activities</option>
<option value="Career Guidance">Career Guidance</option>
</select>
</div>
<div className="form-group">
<label htmlFor="pitchDesc">Brief Concept / Outline *</label>
<textarea id="pitchDesc" rows="3" placeholder="Explain the key learning takeaways and target student cohort..." required name="pitchDesc"></textarea>
</div>
<div style={{ marginTop: "20px", display: "flex", justifyContent: "flex-end", gap: "10px" }}>
<button className="btn btn-outline btn-sm" type="button" id="cancelPitchBtn">Cancel</button>
<button className="btn btn-coral btn-sm" type="submit">Submit Proposal</button>
</div>
</form>
</div>
</div>
<div role="dialog" aria-modal="true" aria-hidden={!(p.modal === "volunteerModal")} className={"modal-overlay" + (p.modal === "volunteerModal" ? " open" : "")} id="volunteerModal" aria-label="Volunteer for a team">
<div className="modal-window">
<button className="modal-close" type="button" id="closeVolunteerModalBtn" aria-label="Close dialog">×</button>
<div className="eyebrow" style={{ marginBottom: "10px" }}><span className="dot"></span> Chapter Committee</div>
<h2 style={{ fontSize: "22px", marginBottom: "8px" }}>Volunteer for ICEM ACM</h2>
<p style={{ fontSize: "13.5px", color: "var(--muted)", marginBottom: "18px" }}>
      Join the organizing sub-committees and earn volunteer recognition under the Department of AI &amp; DS.
    </p>
<form id="volunteerForm">
<div className="form-group">
<label htmlFor="volName">Full Name *</label>
<input defaultValue={p.session.name} type="text" id="volName" placeholder="Your name" required name="volName" />
</div>
<div className="form-group">
<label htmlFor="volTeam">Preferred Committee *</label>
<select id="volTeam" required name="volTeam">
<option value="Technical Mentorship &amp; Labs">Technical Mentorship &amp; Labs</option>
<option value="Hackathon Logistics &amp; Sprints">Hackathon Logistics &amp; Sprints</option>
<option value="Design, Branding &amp; Web">Design, Branding &amp; Web Platform</option>
<option value="PR, Media &amp; Student Outreach">PR, Media &amp; Student Outreach</option>
</select>
</div>
<div className="form-group">
<label htmlFor="volSkills">Primary Skills / Interests</label>
<input type="text" id="volSkills" placeholder="e.g. Python, Graphic Design, Event Anchor, Photography" name="volSkills" />
</div>
<div style={{ marginTop: "20px", display: "flex", justifyContent: "flex-end", gap: "10px" }}>
<button className="btn btn-outline btn-sm" type="button" id="cancelVolunteerBtn">Cancel</button>
<button className="btn btn-blue btn-sm" type="submit">Register as Volunteer</button>
</div>
</form>
</div>
</div>
{p.isPublisher && <div role="dialog" aria-modal="true" aria-hidden={!(p.modal === "momModal")} className={"modal-overlay" + (p.modal === "momModal" ? " open" : "")} id="momModal" aria-label="Record meeting minutes">
<div className="modal-window">
<button className="modal-close" type="button" id="closeMomModalBtn" aria-label="Close dialog">×</button>
<div className="eyebrow" style={{ marginBottom: "10px" }}><span className="dot"></span> Council Secretariat</div>
<h2 style={{ fontSize: "22px", marginBottom: "8px" }}>Record Executive Meeting Minutes (MoM)</h2>
<p style={{ fontSize: "13px", color: "var(--muted)", marginBottom: "18px" }}>
      Log the official proceedings, discussion points, council resolutions, and task assignments for archive.
    </p>
<form id="formMomModal">
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
<div className="form-group">
<label htmlFor="momCode">Meeting Reference / No. *</label>
<input type="text" id="momCode" placeholder="e.g. MoM/2026/05" required name="momCode" />
</div>
<div className="form-group">
<label htmlFor="momDate">Date &amp; Time *</label>
<input type="text" id="momDate" placeholder="e.g. October 22, 2026 · 04:30 PM" required name="momDate" />
</div>
</div>
<div className="form-group">
<label htmlFor="momSubject">Meeting Subject / Conclave Title *</label>
<input type="text" id="momSubject" placeholder="e.g. Finalization of Problem Statements for Hackathon 2026" required name="momSubject" />
</div>
<div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
<div className="form-group">
<label htmlFor="momChair">Presided By / Chair *</label>
<input defaultValue={p.session.name} type="text" id="momChair" required name="momChair" />
</div>
<div className="form-group">
<label htmlFor="momVenue">Venue / Mode *</label>
<input type="text" id="momVenue" defaultValue="AI &amp; DS Seminar Hall 301" required name="momVenue" />
</div>
</div>
<div className="form-group">
<label htmlFor="momAttendees">Attendees Present (Comma separated) *</label>
<input type="text" id="momAttendees" placeholder="e.g. Parth S., Samruddhi M., Aaditya T., Deep B., Shridhar K., Khushi U." required name="momAttendees" />
</div>
<div className="form-group">
<label htmlFor="momResolutions">Resolutions &amp; Key Decisions *</label>
<textarea id="momResolutions" rows="3" placeholder="Summarize council consensus, approved motions, and budget sanctions..." required name="momResolutions"></textarea>
</div>
<div className="form-group">
<label htmlFor="momActionItems">Action Items &amp; Deadlines *</label>
<textarea id="momActionItems" rows="2" placeholder="e.g. Deep B. to deploy online registration by Oct 28; Khushi U. to publish guidelines..." required name="momActionItems"></textarea>
</div>
<div style={{ marginTop: "20px", display: "flex", justifyContent: "flex-end", gap: "10px" }}>
<button className="btn btn-outline btn-sm" type="button" id="cancelMomBtn">Cancel</button>
<button className="btn btn-blue btn-sm" type="submit">Archive &amp; Publish MoM</button>
</div>
</form>
</div>
</div>}
<footer>
<div className="wrap">
<div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "16px", paddingBottom: "14px", borderBottom: "1px solid var(--line)", marginBottom: "14px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
<div style={{ background: "#fff", padding: "4px 6px", borderRadius: "8px", border: "1px solid var(--line)", display: "flex", alignItems: "center", gap: "6px" }}>
<img src={asset("indira-college-logo.png")} alt="Indira College" style={{ height: "28px", width: "auto" }} />
<span style={{ width: "1px", height: "18px", background: "var(--line)", display: "inline-block" }}></span>
<img src={asset("acm-icem-logo.png")} alt="ACM ICEM" style={{ height: "28px", width: "auto" }} />
</div>
<div>
<b style={{ fontSize: "13px", color: "var(--ink)" }}>Indira College of Engineering &amp; Management</b>
<span style={{ display: "block", fontSize: "11.5px", color: "var(--muted)" }}>ACM Student Chapter • Dept. of AI &amp; Data Science</span>
</div>
</div>
<div style={{ fontSize: "12px", color: "var(--muted)" }}>
        Approved by AICTE • Affiliated to Savitribai Phule Pune University (SPPU)
      </div>
</div>
<div className="footer-bottom">
<span>© 2026 ICEM ACM Student Chapter — Dept. of AI &amp; Data Science. All rights reserved.</span>
<span>HOD: Dr Manjusha Tatiya | Coordinator &amp; Financer: Dr. S. D. Babar | Chair: Parth Sawant</span>
</div>
</div>
</footer>
<div className={"toast" + (Boolean(p.message) ? " show" : "")} id="toast" role="status" aria-live="polite">
<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
<span id="toastMsg">{p.message}</span>
</div>
<SelectedNotice portal={p} />
    </>
  );
}
