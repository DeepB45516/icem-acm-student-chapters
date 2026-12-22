import { isCollegeEmail, isMemberEmail, normalizeEmail, webmasterEmail } from "../auth/portalIdentity.mjs";

const placeholderNames = new Set(["chapter member", "student user", "student member", "new student member", "user"]);
const placeholderEmails = new Set(["member@indiraicem.ac.in", "student@indiraicem.ac.in"]);
// Keep reading dashboard sessions created by either version of the frontend.
const sessionKeys = [
  ["localStorage", "icem_acm_session"],
  ["localStorage", "acm_user"],
  ["sessionStorage", "acm_user"],
];

export function getSessionDisplayName(session) {
  const name = typeof session?.name === "string" ? session.name.trim() : "";
  if (name && !placeholderNames.has(name.toLowerCase())) return name;

  const email = normalizeEmail(session?.email);
  const [localPart, domain] = email.split("@");
  if (!domain || placeholderEmails.has(email)) return name;

  const emailName = localPart.split(/[._-]+/).filter(Boolean)
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join(" ");
  return emailName || name;
}

function sessionRole(session) {
  return typeof session?.role === "string" ? session.role.toLowerCase().replace(/[\s-]/g, "") : "";
}

export function isVisitorSession(session) {
  return session?.role === "visitor";
}

export function isMemberSession(session) {
  return session?.role === "member";
}

export function isWebmasterSession(session) {
  return (isMemberSession(session) || session?.role === "webmaster") &&
    normalizeEmail(session.email) === webmasterEmail;
}

export function readPreviewSession() {
  for (const [storage, key] of sessionKeys) {
    try {
      const user = JSON.parse(window[storage].getItem(key));
      if (!user || typeof user !== "object" || Array.isArray(user)) continue;

      const role = sessionRole(user);
      const email = normalizeEmail(user.email);
      if (email === webmasterEmail && role === "webmaster") {
        return { ...user, email, role: "webmaster" };
      }
      if (["member", "chaptermember"].includes(role) && isMemberEmail(email)) {
        return { ...user, email, role: "member" };
      }
      if ((!role || role === "student" || role === "studentuser") &&
          isCollegeEmail(email) && !isMemberEmail(email)) {
        return { ...user, email, role: "student" };
      }
    } catch {
      // Continue with the other saved session formats.
    }
  }

  return null;
}

export function savePreviewSession(session) {
  try {
    window.localStorage.setItem("icem_acm_session", JSON.stringify(session));
  } catch {
    throw new Error("Your browser could not save the sign-in session.");
  }
}

export function clearPreviewSession() {
  for (const [storage, key] of sessionKeys) {
    try {
      window[storage].removeItem(key);
    } catch {
      // Continue clearing other stored sessions if this storage is unavailable.
    }
  }
}
