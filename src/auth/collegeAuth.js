import { isCollegeEmail, isMemberEmail, normalizeEmail, webmasterEmail } from "./portalIdentity.mjs";

const sessionPath = process.env.NEXT_PUBLIC_COLLEGE_SESSION_PATH?.trim();
export const collegeAuthEnabled = Boolean(sessionPath);

async function requestSession(method, input) {
  const origin = window.location.origin;
  const url = new URL(sessionPath, origin);
  if (!sessionPath.startsWith("/") || url.origin !== origin || url.search || url.hash) {
    throw new Error("The college sign-in service must use a same-origin path.");
  }

  try {
    return await fetch(url, {
      method,
      mode: "same-origin",
      credentials: "same-origin",
      redirect: "error",
      cache: "no-store",
      headers: {
        Accept: "application/json",
        ...(input ? { "Content-Type": "application/json" } : {}),
      },
      body: input ? JSON.stringify(input) : undefined,
    });
  } catch {
    throw new Error("The college sign-in service is unavailable. Try again.");
  }
}

async function readUser(response) {
  const { user } = (await response.json().catch(() => null)) || {};
  const email = normalizeEmail(user?.email);
  const role = user?.role;
  const student = role === "student" && isCollegeEmail(email) && !isMemberEmail(email);
  const member = role === "member" && isMemberEmail(email);
  const webmaster = role === "webmaster" && email === webmasterEmail;
  if (!student && !member && !webmaster) return null;

  const name = typeof user.name === "string" ? user.name.trim() : "";
  return { email, role, name, prn: user.prn, year: user.year };
}

export async function signInToCollege(input) {
  const response = await requestSession("POST", input);
  if (!response.ok) throw new Error("The college could not sign you in with those details.");

  const user = await readUser(response);
  const allowed = input.mode === "member"
    ? user?.role === "member" || user?.role === "webmaster"
    : user?.role === "student";
  if (!allowed) {
    await signOutOfCollege();
    throw new Error("The college sign-in service did not return an account for this login option.");
  }
}

export async function readCollegeSession() {
  const response = await requestSession("GET");
  if (response.status === 401) return null;
  if (!response.ok) throw new Error("The college session could not be checked.");
  return readUser(response);
}

export async function signOutOfCollege() {
  const response = await requestSession("DELETE");
  if (!response.ok && response.status !== 401) {
    throw new Error("The college session could not be signed out. Try again.");
  }
}
