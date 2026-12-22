import { createRecordId } from "@/components/createRecordId";
import { readPortalSession } from "@/auth/portalAuth";
import { isWebmasterSession } from "@/components/siteSession";
import { contentImage, externalUrl, getStoredContent } from "@/components/useStoredContent";

export const keys = {
  notices: "acm_custom_notices",
  events: "acm_custom_events",
  resources: "acm_custom_resources",
  certificates: "acm_custom_certs",
  minutes: "acm_custom_minutes",
  achievements: "acm_custom_achievements",
  gallery: "acm_custom_gallery",
  reports: "acm_custom_reports",
  completed: "acm_custom_completed",
};

export const publicContentTypes = ["notices", "events", "achievements", "gallery", "reports", "completed"];

function readRecords(kind) {
  if (kind === "certificates") {
    try {
      const saved = JSON.parse(localStorage.getItem(keys.certificates));
      return Object.values(saved || {}).filter((record) => record && typeof record === "object");
    } catch {
      return [];
    }
  }
  return getStoredContent(keys[kind]);
}

export function readPortalContent() {
  return Object.fromEntries(Object.keys(keys).map((kind) => [kind, readRecords(kind)]));
}

export async function updateRecords(kind, change) {
  if (!isWebmasterSession(await readPortalSession())) {
    throw new Error("Only the chapter webmaster can change published content.");
  }
  const records = change(readRecords(kind));
  const value = kind === "certificates" ? Object.fromEntries(records.map((record) => [record.id, record])) : records;
  localStorage.setItem(keys[kind], JSON.stringify(value));
}

function field(fields, name) {
  const value = fields.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function link(fields, name) {
  const value = field(fields, name);
  if (!value) return "";
  const url = externalUrl(value) || (/^[\w.-]+\.[a-z]{2,}(?:[/:?#]|$)/i.test(value) ? externalUrl("https://" + value) : null);
  if (!url) throw new Error("Enter a valid HTTP or HTTPS link.");
  return url;
}

function image(fields, name) {
  const value = field(fields, name);
  return contentImage(value) || link(fields, name);
}

function eventTrack(value) {
  if (/coding|contest|hackathon|competition/i.test(value)) return "competition";
  if (/career|industry|placement/i.test(value)) return "career";
  if (/research|paper/i.test(value)) return "research";
  return "tech";
}

const notice = (get, title, category, reference, issuer, body) => ({
  title: get(title), category: get(category), refNo: get(reference), issuer: get(issuer), body: get(body),
  date: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }),
});

const event = (fields, get, title, type, date, registration, photo, description) => ({
  name: get(title), activityType: get(type), track: eventTrack(get(type)), date: get(date),
  regLink: link(fields, registration), image: image(fields, photo), description: get(description),
});

const achievement = (fields, get, title, category, who, desc, url) => ({
  title: get(title), badge: get(category), who: get(who), desc: get(desc), link: link(fields, url),
});

const gallery = (fields, get, title, category, photo) => ({
  caption: get(title), tag: get(category), image: image(fields, photo),
});

const report = (fields, get, title, metrics, desc, url) => ({
  title: get(title), meta: get(metrics), desc: get(desc), link: link(fields, url),
});

const completed = (get, title, date, type, desc) => ({
  title: get(title), date: get(date), activityType: get(type), desc: get(desc),
});

export const forms = {
  formUploadNotice: "notices",
  formUploadEvent: "events",
  formUploadResource: "resources",
  formIssueCert: "certificates",
  formUploadAchievement: "achievements",
  formUploadGallery: "gallery",
  formUploadReport: "reports",
  formUploadCompleted: "completed",
  formMomModal: "minutes",
  formWmUploadEvent: "events",
  formWmUploadAchievement: "achievements",
  formWmUploadGallery: "gallery",
  formWmUploadReport: "reports",
  formWmUploadCompleted: "completed",
  formWmUploadNotice: "notices",
};

export async function recordFromForm(form, session) {
  const fields = new FormData(form);
  const get = (name) => field(fields, name);
  const id = createRecordId();
  const kind = forms[form.id];
  let data;

  switch (form.id) {
    case "formUploadNotice":
      data = notice(get, "noticeTitle", "noticeCat", "noticeRef", "noticeIssuer", "noticeBody");
      break;
    case "formWmUploadNotice":
      data = notice(get, "wmNoticeTitle", "wmNoticeCat", "wmNoticeRef", "wmNoticeIssuer", "wmNoticeBody");
      break;
    case "formUploadEvent":
      data = event(fields, get, "eventTitle", "eventActivityType", "eventDate", "eventRegLink", "eventImage", "eventDesc");
      break;
    case "formWmUploadEvent":
      data = event(fields, get, "wmEventTitle", "wmEventActivityType", "wmEventDate", "wmEventRegLink", "wmEventImage", "wmEventDesc");
      break;
    case "formUploadResource":
      data = { title: get("resTitle"), category: get("resCat"), desc: get("resDesc"), link: link(fields, "resLink") };
      break;
    case "formIssueCert": {
      const code = `ACM-ICEM-2026-${id.slice(0, 8).toUpperCase()}`;
      data = {
        id: code, name: get("certRecipName"), prn: get("certRecipPrn"), event: get("certEventName"),
        grade: get("certGrade"), date: get("certDateIssued"),
      };
      const subtle = globalThis.crypto?.subtle;
      if (typeof subtle?.digest === "function" && typeof TextEncoder === "function") {
        const bytes = new TextEncoder().encode(JSON.stringify(data));
        const digest = new Uint8Array(await subtle.digest("SHA-256", bytes));
        data.hash = "SHA-256: " + [...digest].slice(0, 8).map((byte) => byte.toString(16).padStart(2, "0")).join("");
      }
      break;
    }
    case "formMomModal":
      data = {
        code: get("momCode"), title: get("momSubject"), date: get("momDate"), chair: get("momChair"),
        venue: get("momVenue"), attendees: get("momAttendees"), resolutions: get("momResolutions"), actions: get("momActionItems"),
      };
      break;
    case "formUploadAchievement":
      data = achievement(fields, get, "achieveTitle", "achieveBadge", "achieveWho", "achieveDesc", "achieveLink");
      break;
    case "formWmUploadAchievement":
      data = achievement(fields, get, "wmAchTitle", "wmAchCategory", "wmAchStudent", "wmAchSummary", "wmAchLink");
      break;
    case "formUploadGallery":
      data = gallery(fields, get, "galleryCaption", "galleryTag", "galleryImage");
      break;
    case "formWmUploadGallery":
      data = gallery(fields, get, "wmGalCaption", "wmGalCategory", "wmGalImage");
      break;
    case "formUploadReport":
      data = report(fields, get, "reportTitle", "reportMeta", "reportDesc", "reportLink");
      break;
    case "formWmUploadReport":
      data = report(fields, get, "wmRepTitle", "wmRepMetrics", "wmRepSummary", "wmRepLink");
      break;
    case "formUploadCompleted":
      data = completed(get, "compTitle", "compDate", "compType", "compDesc");
      break;
    case "formWmUploadCompleted":
      data = completed(get, "wmCompTitle", "wmCompDate", "wmCompType", "wmCompDesc");
      break;
    default:
      return null;
  }
  if (!data.title && !data.name && !data.caption) throw new Error("Enter a name or title.");
  if (kind === "gallery" && !data.image) throw new Error("Choose an image or enter its URL.");
  return { kind, record: { id, isCustom: true, uploadedBy: session.name, ...data } };
}
