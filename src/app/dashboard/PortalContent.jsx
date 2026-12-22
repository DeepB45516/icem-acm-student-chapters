import { CalendarDays, ClipboardList, FileText, Plus, ScrollText } from "lucide-react";
import { contentImage, externalUrl } from "@/components/useStoredContent";
import { publicContentTypes } from "./portalStorage";

export const extraSections = {
  constitution: "Chapter Constitution",
  treasury: "Chapter Treasury",
  leave: "OD Leave & Grievances",
};

const contentLabels = {
  notices: "Circular",
  events: "Activity",
  resources: "Resource",
  certificates: "Certificate",
  minutes: "Meeting Minutes",
  achievements: "Achievement",
  gallery: "Gallery Photo",
  reports: "Event Report",
  completed: "Chapter History",
};

function EmptyState({ icon: Icon, title, children, action }) {
  return (
    <div className="portal-empty">
      <span className="portal-empty-icon"><Icon size={22} aria-hidden="true" /></span>
      <h4>{title}</h4>
      <p>{children}</p>
      {action}
    </div>
  );
}

function StudioButton({ pane, children }) {
  return <button type="button" className="btn btn-blue btn-sm portal-empty-action" data-open-studio={pane}><Plus size={14} />{children}</button>;
}

function NoticeCard({ notice, portal, summary = false }) {
  const category = notice.category || notice.tag || "Circular";
  const author = notice.issuer || notice.author;
  return (
    <article className="notice-card custom-uploaded-notice">
      <div className="notice-header">
        <div>
          <span className="notice-tag">{category}</span>
          <span className="item-custom-tag">Member Upload</span>
        </div>
        <span className="notice-date">{notice.refNo && `Ref: ${notice.refNo} · `}{notice.date}</span>
      </div>
      {notice.isOfficialLetter && !summary && (
        <div className="notice-letterhead">
          <b>INDIRA COLLEGE OF ENGINEERING AND MANAGEMENT, PUNE</b>
          <p>DEPARTMENT OF ARTIFICIAL INTELLIGENCE &amp; DATA SCIENCE (AI &amp; DS)</p>
        </div>
      )}
      <h3>{notice.title}</h3>
      <div className="notice-body"><p className="portal-preline">{summary && notice.body?.length > 320 ? `${notice.body.slice(0, 320)}…` : notice.body}</p></div>
      <div className="notice-signature">
        <b>{author}</b>
        <div className="portal-inline-actions">
          {summary ? (
            <button type="button" className="btn btn-outline btn-sm" data-switch-tab="notices">Open Full Circular →</button>
          ) : (
            <>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => portal.openNotice(notice)}>Read Full Details</button>
              <button type="button" className="btn btn-coral btn-sm" onClick={() => portal.copy([notice.title, notice.refNo, notice.body].filter(Boolean).join("\n"), "Notice copied.")}>Copy Notice</button>
              {portal.isPublisher && <button type="button" className="item-delete-btn" onClick={() => portal.removeItem("notices", notice.id)}>Delete</button>}
            </>
          )}
        </div>
      </div>
    </article>
  );
}

export function NoticeSpotlight({ portal }) {
  const notice = portal.content.notices[0];
  if (notice) return <NoticeCard notice={notice} portal={portal} summary />;
  return <div className="spotlight-empty">No official notices or circulars are currently in effect.</div>;
}

export function NoticeList({ portal }) {
  const { notices } = portal.content;
  if (!notices.length) {
    return (
      <EmptyState icon={FileText} title="No Official Notices or Circulars" action={portal.isPublisher && <StudioButton pane="notice">Publish First Circular</StudioButton>}>
        There are currently no active executive orders, meeting circulars, or chapter notices published.
      </EmptyState>
    );
  }

  return notices.map((notice) => <NoticeCard key={notice.id} notice={notice} portal={portal} />);
}

export function ActivityCards({ portal }) {
  const matches = (event) => portal.trackFilter === "all" || (event.track || "tech") === portal.trackFilter;
  const live = portal.content.events.filter(matches);
  if (!portal.content.events.length) {
    return (
      <EmptyState icon={CalendarDays} title="No Upcoming Activities Scheduled" action={portal.isPublisher && <StudioButton pane="event">Post New Activity</StudioButton>}>
        New technical workshops, coding leagues, hackathons, and seminars will appear here as soon as they are announced by the Chapter Webmaster.
      </EmptyState>
    );
  }
  if (!live.length) {
    return <EmptyState icon={CalendarDays} title="No matching activities">Choose another activity filter.</EmptyState>;
  }

  return live.map((event) => {
    const title = event.name || event.title;
    const image = contentImage(event.image);
    const registration = externalUrl(event.regLink || event.registrationLink);
    return (
      <article className="activity-card custom-uploaded-card" key={event.id}>
        {image && <img className="portal-activity-image" src={image} alt="" />}
        <div className="portal-inline-actions"><span className="item-custom-tag">Live Broadcast</span><span className="activity-badge">{event.activityType || event.categoryName || event.tag}</span></div>
        <h3>{title}</h3>
        <p>{event.description || event.desc}</p>
        <p><b>{event.date}</b></p>
        {registration ? (
          <a className="btn btn-blue btn-sm" href={registration} target="_blank" rel="noopener noreferrer">Register / RSVP Link</a>
        ) : (
          <button type="button" className="btn btn-outline btn-sm" disabled={portal.confirmed.includes(event.id)} onClick={() => portal.rsvp(event.id, title)}>
            {portal.confirmed.includes(event.id) ? "RSVP Confirmed" : "RSVP / Register Free"}
          </button>
        )}
        {portal.isPublisher && <button type="button" className="item-delete-btn" onClick={() => portal.removeItem("events", event.id)}>Delete</button>}
      </article>
    );
  });
}

function MinutesCard({ meeting, portal }) {
  return (
    <article className="mom-card">
      <div className="mom-header">
        <div>
          <span className="mom-badge">{meeting.code}</span>
          <h3 className="mom-title">{meeting.title || meeting.meeting}</h3>
        </div>
        <div className="portal-inline-actions">
          <button type="button" className="btn btn-outline btn-sm" onClick={() => window.print()}>Print MoM</button>
          {meeting.id && portal.isPublisher && <button type="button" className="item-delete-btn" onClick={() => portal.removeItem("minutes", meeting.id)}>Delete MoM</button>}
        </div>
      </div>
      <div className="mom-meta-grid">
        <div><b>Date:</b> {meeting.date}</div>
        <div><b>Venue:</b> {meeting.venue}</div>
        {meeting.chair && <div><b>Convenor:</b> {meeting.chair}</div>}
      </div>
      <p className="portal-minutes-attendees"><b>Attendees Present:</b> {meeting.attendees}</p>
      <div className="mom-resolutions">
        <h5>Official Resolutions &amp; Motions Carried:</h5>
        <p className="portal-preline">{meeting.resolutions || meeting.agenda}</p>
      </div>
      {meeting.actions && <p className="portal-preline">{meeting.actions}</p>}
    </article>
  );
}

export function MeetingCards({ portal }) {
  const { minutes } = portal.content;
  if (!minutes.length) {
    return (
      <EmptyState icon={ClipboardList} title="No Meeting Minutes (MoM) Recorded Yet" action={portal.isPublisher && <button type="button" className="btn btn-blue btn-sm portal-empty-action" data-open-modal="momModal">Record Council Meeting</button>}>
        Official Chapter Council session proceedings, strategic resolutions, and committee action items will appear here once published.
      </EmptyState>
    );
  }

  return minutes.map((meeting) => <MinutesCard meeting={meeting} portal={portal} key={meeting.id || meeting.code} />);
}

function ResourceCard({ resource, portal }) {
  const link = externalUrl(resource.link);
  return (
    <article className="resource-box">
      <h3>{resource.title}</h3>
      <span className="portal-resource-category">{resource.category || resource.tag}</span>
      <p>{resource.desc}</p>
      {link && <a className="btn btn-outline btn-sm" href={link} target="_blank" rel="noopener noreferrer">Download / Open Link</a>}
      {resource.id && portal.isPublisher && <button type="button" className="item-delete-btn" onClick={() => portal.removeItem("resources", resource.id)}>Delete</button>}
    </article>
  );
}

export function ResourceCards({ portal }) {
  const { resources } = portal.content;
  if (!resources.length) {
    return (
      <EmptyState icon={FileText} title="No Learning Resources Published Yet" action={portal.isPublisher && <StudioButton pane="resource">Share New Material</StudioButton>}>
        Curated computing tools, research databases, starter code, and placement vaults will appear here once published.
      </EmptyState>
    );
  }

  return resources.map((resource) => <ResourceCard key={resource.id} resource={resource} portal={portal} />);
}

export function UploadList({ portal, webmaster = false }) {
  if (!portal.isPublisher) return null;

  const records = Object.entries(portal.content).flatMap(([kind, items]) => {
    if (webmaster && (!publicContentTypes.includes(kind) || (portal.managerFilter !== "all" && portal.managerFilter !== kind))) {
      return [];
    }
    return items.map((record) => ({ kind, record }));
  });
  if (!records.length) return <p className="portal-upload-empty">No items published yet.</p>;

  return records.map(({ kind, record }) => (
    <div className="uploaded-item" key={`${kind}-${record.id}`}>
      <div><b>{record.title || record.name || record.caption}</b><div className="portal-resource-category">{contentLabels[kind]}</div></div>
      <button type="button" className="item-delete-btn" onClick={() => portal.removeItem(kind, record.id)}>Delete</button>
    </div>
  ));
}

export function ExtraDirectoryLinks({ portal }) {
  const links = Object.entries(extraSections).filter(([id, label]) => portal.showLink(id, label));
  if (!links.length) return null;

  return (
    <details className="drawer-tier-group portal-more-tools" open={portal.directorySearch ? true : undefined}>
      <summary className="drawer-tier-label">More Chapter Services</summary>
      <div className="drawer-tabs-grid">
        {links.map(([id, label]) => (
          <button type="button" key={id} data-tab={id} className={`drawer-tab-item${id === portal.tab ? " active" : ""}`}><ScrollText size={15} />{label}</button>
        ))}
      </div>
    </details>
  );
}

export function SelectedNotice({ portal }) {
  const notice = portal.selectedNotice;
  if (!notice) return null;

  return (
    <div className="modal-overlay open" id="selectedNoticeModal">
      <section className="modal-window" role="dialog" aria-modal="true" aria-labelledby="selected-notice-title">
        <button type="button" className="modal-close" aria-label="Close dialog" data-close-modal>×</button>
        <span className="notice-tag">{notice.category || notice.tag || "Circular"}</span>
        <h2 id="selected-notice-title">{notice.title}</h2>
        <p className="notice-date">{notice.refNo} · {notice.date}</p>
        <p className="notice-body portal-preline">{notice.body}</p>
        <p><b>{notice.issuer || notice.author}</b></p>
      </section>
    </div>
  );
}
