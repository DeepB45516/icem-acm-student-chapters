import { clearPreviewSession, readPreviewSession, savePreviewSession } from "@/components/siteSession";
import { collegeAuthEnabled, readCollegeSession, signInToCollege, signOutOfCollege } from "./collegeAuth";
import { finishGoogleSignIn, googleSessionChangeEvent, readGoogleSession, signOutOfGoogle } from "./googleAuth";
import { isCollegeEmail, isMemberEmail, normalizeEmail } from "./portalIdentity.mjs";

export { googleSignInEnabled, startGoogleSignIn } from "./googleAuth";
export { collegeAuthEnabled } from "./collegeAuth";

const sessionChangeEvent = "icem-acm-session-change";
const successMessages = {
  student: "Signed in successfully",
  member: "Signed in successfully as Chapter Member",
  register: "Registration completed successfully! Welcome to ICEM ACM Chapter.",
};
let collegeSessionRequest;

function sessionChanged() {
  collegeSessionRequest = undefined;
  window.dispatchEvent(new Event(sessionChangeEvent));
}

export async function signInToPortal({ mode, email, password, name, academicYear, rememberMe, acceptedEthics }) {
  const address = normalizeEmail(email);
  if (!Object.hasOwn(successMessages, mode)) throw new Error("Choose a valid sign-in option.");
  if (!address) throw new Error("Enter your email address.");

  const member = mode === "member";
  if (member && !isMemberEmail(address)) {
    throw new Error(isCollegeEmail(address)
      ? "Use Student Login for this college email address."
      : "Use Continue with Google for this email address.");
  }
  if (!member && isMemberEmail(address)) throw new Error("Use Chapter Member Login for this email address.");
  if (!member && !isCollegeEmail(address)) throw new Error("Use Continue with Google for a non-college email address.");

  if (collegeAuthEnabled) {
    await signInToCollege({ mode, email: address, password, name, academicYear, rememberMe, acceptedEthics });
    await signOutOfGoogle();
    clearPreviewSession();
  } else {
    await signOutOfGoogle();
    savePreviewSession(mode === "register"
      ? { name, email: address, role: "student", year: academicYear }
      : { name: member ? "Chapter Member" : "Student User", email: address, role: mode });
  }

  sessionChanged();
  return successMessages[mode];
}

export async function completePortalGoogleSignIn(code) {
  await finishGoogleSignIn(code);
  try {
    if (collegeAuthEnabled) await signOutOfCollege();
  } catch (error) {
    await signOutOfGoogle();
    throw error;
  }
  clearPreviewSession();
  sessionChanged();
}

export async function readPortalSession() {
  if (!collegeAuthEnabled) return readPreviewSession() || readGoogleSession();

  if (!collegeSessionRequest) {
    const request = readCollegeSession().catch(() => null).finally(() => {
      if (collegeSessionRequest === request) collegeSessionRequest = undefined;
    });
    collegeSessionRequest = request;
  }
  return (await collegeSessionRequest) || readGoogleSession();
}

export async function signOutOfPortal() {
  await signOutOfGoogle();
  if (collegeAuthEnabled) await signOutOfCollege();
  clearPreviewSession();
  sessionChanged();
}

export function subscribeToPortalSession(refresh) {
  const events = [sessionChangeEvent, googleSessionChangeEvent, "storage", "pageshow", "focus"];
  events.forEach((event) => window.addEventListener(event, refresh));
  return () => events.forEach((event) => window.removeEventListener(event, refresh));
}
