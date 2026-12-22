"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { readPortalSession, signOutOfPortal } from "@/auth/portalAuth";
import { getSessionDisplayName, isMemberSession, isVisitorSession, isWebmasterSession } from "@/components/siteSession";
import { useSiteSession } from "@/components/useSiteSession";
import { contentImage } from "@/components/useStoredContent";
import VisitorDashboard from "./VisitorDashboard";
import PortalHeader from "./PortalHeader";
import PortalPanels from "./PortalPanels";
import PortalFooter from "./PortalFooter";
import { extraSections } from "./PortalContent";
import { initialCertificates } from "./dashboardData";
import { forms, keys, publicContentTypes, readPortalContent, recordFromForm, updateRecords } from "./portalStorage";
import "./dashboard.css";

const defaultSession = { name: "Student Member", email: "student@indiraicem.ac.in", role: "student", prn: "72149821H" };

const titles = {
  overview: "Dashboard Overview",
  notices: "Notices & Circulars",
  officers: "Office Bearers Directory",
  activities: "Core Activity Tracks & Events",
  minutes: "Executive Meeting Minutes (MoM)",
  hub: "Student Hub & Resources",
  certificates: "Certificate Verification Vault",
  upload: "Content Upload Studio",
  webmaster: "Public Website CMS",
  profile: "My Profile & ID Card",
  ...extraSections,
};

const aliases = { verify: "certificates", studio: "upload", resources: "hub" };
const fileFields = { eventImageFile: "eventImage", galleryImageFile: "galleryImage", wmEventFile: "wmEventImage", wmGalFile: "wmGalImage" };
const imageFields = Object.values(fileFields);
const uploadButtons = {
  overviewQuickUploadNoticeBtn: "notice",
  btnOpenNoticeModal: "notice",
  btnUploadNoticeTop: "notice",
  btnOpenEventModal: "event",
  btnUploadEventTop: "event",
  btnOpenResourceModal: "resource",
  btnUploadResourceTop: "resource",
};
const modalButtons = {
  btnOpenMomModal: "momModal",
  btnRecordMomTop: "momModal",
  pitchIdeaBtn: "pitchModal",
  volunteerBtn: "volunteerModal",
};
const openers = new Set(["btnOpenPortalSlider", "portalActivePill", "menuToggle"]);
const closers = new Set(["closeModalBtn", "closeModalOkBtn", "closePitchModalBtn", "cancelPitchBtn", "closeVolunteerModalBtn", "cancelVolunteerBtn", "closeMomModalBtn", "cancelMomBtn"]);
const printButtons = new Set(["printCircularBtn", "printMinutesBtn", "printCardBtn", "btnPrintCert"]);

function canOpen(tab, isPublisher) {
  return typeof titles[tab] === "string" && (isPublisher || (tab !== "upload" && tab !== "webmaster"));
}

export default function DashboardPage() {
  const router = useRouter();
  const session = useSiteSession();

  useEffect(() => {
    if (session === null) router.replace("/login/");
  }, [router, session]);

  if (!session) return null;
  if (isVisitorSession(session)) return <VisitorDashboard />;

  return <Dashboard storedSession={session} />;
}

function Dashboard({ storedSession }) {
  const root = useRef(null);
  const drawer = useRef(null);
  const toastTimer = useRef(null);
  const submittingForm = useRef(false);
  const focusedBeforeModal = useRef(null);
  const [tab, setTab] = useState("overview");
  const [studioPane, setStudioPane] = useState("pane-upload-notice");
  const [webPane, setWebPane] = useState("pane-wm-event");
  const [directorySearch, setDirectorySearch] = useState("");
  const [trackFilter, setTrackFilter] = useState("all");
  const [officerFilter, setOfficerFilter] = useState("all");
  const [officerSearch, setOfficerSearch] = useState("");
  const [managerFilter, setManagerFilter] = useState("all");
  const [content, setContent] = useState(() => Object.fromEntries(Object.keys(keys).map((kind) => [kind, []])));
  const [images, setImages] = useState({});
  const [message, setMessage] = useState("");
  const [modal, setModal] = useState(null);
  const [selectedNotice, setSelectedNotice] = useState(null);
  const [cert, setCert] = useState(null);
  const [confirmed, setConfirmed] = useState([]);

  const session = Object.fromEntries(Object.entries(defaultSession).map(([field, fallback]) => {
    const value = field === "name" ? getSessionDisplayName(storedSession) : storedSession?.[field];
    return [field, typeof value === "string" && value.trim() ? value.trim() : fallback];
  }));
  const isPublisher = isWebmasterSession(storedSession);
  const isMember = isMemberSession(storedSession) || isPublisher;
  const roleLabel = isPublisher ? "Webmaster" : isMember ? "Member" : "Student";
  const memberId = `ICEM-ACM-2026-${session.prn.slice(0, 6)}`;
  const initials = session.name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join("").toUpperCase();

  useEffect(() => {
    function refreshContent() {
      setContent(readPortalContent());
    }

    refreshContent();
    window.addEventListener("storage", refreshContent);
    window.addEventListener("pageshow", refreshContent);
    return () => {
      window.removeEventListener("storage", refreshContent);
      window.removeEventListener("pageshow", refreshContent);
      clearTimeout(toastTimer.current);
    };
  }, []);

  useEffect(() => {
    function restoreSection() {
      const id = location.hash.slice(1);
      const target = aliases[id] || id;
      setTab(canOpen(target, isPublisher) ? target : "overview");
    }
    restoreSection();
    window.addEventListener("hashchange", restoreSection);
    return () => window.removeEventListener("hashchange", restoreSection);
  }, [isPublisher]);

  useEffect(() => {
    if (!modal) return;
    const overlay = root.current?.querySelector(".modal-overlay.open");
    overlay?.querySelector("button, input, textarea")?.focus();

    function escapeModal(event) {
      if (event.key === "Escape") {
        setModal(null);
        setSelectedNotice(null);
      }
    }

    window.addEventListener("keydown", escapeModal);
    return () => {
      window.removeEventListener("keydown", escapeModal);
      focusedBeforeModal.current?.focus();
    };
  }, [modal]);

  function notify(text) {
    setMessage(text);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setMessage(""), 3500);
  }

  function selectSection(target) {
    if (!canOpen(target, isPublisher)) return;
    drawer.current?.close();
    setTab(target);
    if (tab !== target) setImages({});
    location.hash = target;
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function openStudio(pane) {
    if (!isPublisher) return;
    setStudioPane(`pane-upload-${pane}`);
    selectSection("upload");
  }

  function openModal(id) {
    if (id === "momModal" && !isPublisher) return;
    focusedBeforeModal.current = document.activeElement;
    setModal(id);
  }

  function closeModal() {
    setModal(null);
    setSelectedNotice(null);
  }

  async function copy(value, feedback) {
    try {
      await navigator.clipboard.writeText(value);
      notify(feedback);
    } catch {
      notify("Copy is unavailable in this browser.");
    }
  }

  function verify(value) {
    const id = value.trim().toUpperCase();
    if (!id) return;
    const found = content.certificates.find((record) => record.id === id) || initialCertificates[id];
    setCert(found || { id, notFound: true });
    notify(found ? `Verified credential for ${found.name}!` : `Certificate "${id}" was not found.`);
  }

  async function removeItem(kind, id) {
    if (!isPublisher || !window.confirm("Remove this item from the portal?")) return;
    try {
      await updateRecords(kind, (records) => records.filter((record) => record.id !== id));
      setContent(readPortalContent());
      notify("Item removed.");
    } catch {
      notify("The item could not be removed.");
    }
  }

  async function resetUploads(webmaster) {
    if (!isPublisher || !window.confirm("Clear the uploaded items for this studio from this browser?")) return;
    if (!isWebmasterSession(await readPortalSession())) return;
    try {
      const kinds = webmaster ? publicContentTypes : Object.keys(keys);
      kinds.forEach((kind) => localStorage.removeItem(keys[kind]));
      setContent(readPortalContent());
      notify("Uploaded items cleared.");
    } catch {
      notify("The uploaded items could not be cleared.");
    }
  }

  function applyImage(id, source) {
    const input = root.current?.querySelector(`#${id}`);
    if (!input) return;
    input.value = source;
    setImages((previous) => ({ ...previous, [id]: contentImage(source) }));
  }

  function handleChange(event) {
    const { id, value, files } = event.target;
    if (id === "drawerSearchInput") setDirectorySearch(value);
    if (id === "officerSearchInput") setOfficerSearch(value);
    if (imageFields.includes(id)) setImages((previous) => ({ ...previous, [id]: contentImage(value) }));
    if (fileFields[id] && files?.length) {
      const [file] = files;
      if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type) || file.size > 2_000_000) {
        notify("Choose a PNG, JPEG, WebP, or GIF image smaller than 2 MB.");
        return;
      }
      const urlField = root.current?.querySelector(`#${fileFields[id]}`);
      const previousValue = urlField?.value;
      const reader = new FileReader();
      reader.onload = () => {
        if (urlField?.isConnected && urlField.value === previousValue) applyImage(fileFields[id], String(reader.result));
      };
      reader.onerror = () => notify("The image could not be read.");
      reader.readAsDataURL(file);
    }
  }

  function handleClick(event) {
    if (!(event.target instanceof Element)) return;
    if (event.target === drawer.current) {
      drawer.current.close();
      return;
    }
    if (event.target.classList.contains("modal-overlay")) {
      closeModal();
      return;
    }

    const button = event.target.closest("button");
    if (!button) return;
    const { id, dataset } = button;
    const nextSection = dataset.tab || dataset.switchTab;
    if (nextSection) return selectSection(nextSection);
    if (dataset.studioPane) return setStudioPane(dataset.studioPane);
    if (dataset.wmPane) return setWebPane(dataset.wmPane);
    if (dataset.wmFilter) return setManagerFilter(dataset.wmFilter);
    if (dataset.filterTrack) return setTrackFilter(dataset.filterTrack);
    if (dataset.filterOfficer) return setOfficerFilter(dataset.filterOfficer);
    if (dataset.openStudio || uploadButtons[id]) return openStudio(dataset.openStudio || uploadButtons[id]);
    if (dataset.openModal || modalButtons[id]) return openModal(dataset.openModal || modalButtons[id]);
    if (dataset.closeModal !== undefined || closers.has(id)) return closeModal();
    if (openers.has(id)) {
      setDirectorySearch("");
      drawer.current.querySelector("input").value = "";
      drawer.current.showModal();
      drawer.current.querySelector("input").focus();
      return;
    }
    if (id === "btnClosePortalSlider") return drawer.current.close();
    if (id === "dashLogoutBtn" || id === "profileSignOutBtn" || button.classList.contains("drawer-logout-btn")) {
      drawer.current?.close();
      void signOutOfPortal().catch((error) => notify(error.message));
      return;
    }
    if (printButtons.has(id)) return window.print();
    if (id === "copyMemberIdBtn") return copy(memberId, "Member code copied.");
    if (id === "btnCopyCertCode" && cert && !cert.notFound) return copy(cert.id, "Credential ID copied.");
    if (dataset.certSample) {
      root.current.querySelector("#certInputId").value = dataset.certSample;
      verify(dataset.certSample);
      return;
    }
    if (id === "btnResetToDefaults" || id === "btnResetWebmasterDefaults") return resetUploads(id === "btnResetWebmasterDefaults");
    if (id === "btnUploadImageFile" || id === "btnUploadGalleryFile") {
      root.current.querySelector(id === "btnUploadImageFile" ? "#eventImageFile" : "#galleryImageFile")?.click();
      return;
    }
    if (dataset.wmEventPreset) return applyImage("wmEventImage", dataset.wmEventPreset);
    if (dataset.wmGalleryPreset) return applyImage("wmGalImage", dataset.wmGalleryPreset);
    if (dataset.img) applyImage(button.closest("#formUploadGallery") ? "galleryImage" : "eventImage", dataset.img);
  }

  async function handleSubmit(event) {
    const form = event.target;
    const { id } = form;
    if (id === "formVerifyCert") {
      event.preventDefault();
      verify(String(new FormData(form).get("certInputId") || ""));
      return;
    }
    if (id === "pitchForm" || id === "volunteerForm") {
      event.preventDefault();
      const values = new FormData(form);
      notify(id === "pitchForm" ? `Proposal "${values.get("pitchTitle")}" submitted to Executive Council!` : `Volunteer registered for ${values.get("volTeam")}!`);
      form.reset();
      closeModal();
      return;
    }
    const kind = forms[id];
    if (!kind) return;
    event.preventDefault();
    if (submittingForm.current || !isPublisher) return;
    submittingForm.current = true;
    try {
      const { record } = await recordFromForm(form, session);
      await updateRecords(kind, (records) => [record, ...records]);
      setContent(readPortalContent());
      form.reset();
      setImages({});
      if (modal) closeModal();
      notify(kind === "certificates" ? `Credential issued: ${record.id}` : "Content saved in this browser.");
    } catch (error) {
      notify(error.name === "QuotaExceededError" ? "Browser storage is full. Try a smaller image." : error.message);
    } finally {
      submittingForm.current = false;
    }
  }

  function showLink(id, label) {
    return canOpen(id, isPublisher) && label.toLowerCase().includes(directorySearch.trim().toLowerCase());
  }

  const portal = {
    session, roleLabel, isMember, isPublisher, memberId, initials, tab, title: titles[tab],
    content, images, studioPane, webPane, drawer, directorySearch, managerFilter, trackFilter, officerFilter,
    showLink, showTier: (links) => links.some(([id, label]) => showLink(id, label)),
    showOfficer: (type, terms) => (officerFilter === "all" || officerFilter === type) && terms.includes(officerSearch.trim().toLowerCase()),
    message, modal, selectedNotice, cert, confirmed, notify, copy, removeItem,
    openNotice: (notice) => {
      if (notice.isOfficialLetter) {
        openModal("noticeModal");
      } else {
        setSelectedNotice(notice);
        openModal("selectedNoticeModal");
      }
    },
    rsvp: (id, title) => {
      setConfirmed((previous) => [...previous, id]);
      notify(`RSVP Confirmed for ${title}!`);
    },
    uploadCount: Object.values(content).reduce((total, records) => total + records.length, 0),
    webmasterCount: publicContentTypes.reduce((total, kind) => total + content[kind].length, 0),
  };

  return (
    <div className={`chapter-portal ${isMember ? "member-mode" : "student-mode"}`} ref={root} onClick={handleClick} onChange={handleChange} onSubmit={handleSubmit}>
      <PortalHeader portal={portal} />
      <PortalPanels portal={portal} />
      <PortalFooter portal={portal} />
    </div>
  );
}
