import { basePath } from "@/components/siteAssets";
import { isCollegeEmail, isMemberEmail, normalizeEmail } from "./portalIdentity.mjs";

const projectUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
const storageKey = "icem-acm-google-auth";

export const googleSignInEnabled = Boolean(projectUrl && publishableKey);
export const googleSessionChangeEvent = "icem-acm-google-session-change";

let authClient;
let sessionRead;

async function getAuthClient() {
  if (!googleSignInEnabled) throw new Error("Google sign-in is unavailable.");
  if (!authClient) {
    authClient = import("@supabase/supabase-js").then(({ createClient }) => {
      const { auth } = createClient(projectUrl, publishableKey, {
        auth: {
          flowType: "pkce",
          detectSessionInUrl: false,
          storage: window.sessionStorage,
          storageKey,
        },
      });
      auth.onAuthStateChange((event) => {
        if (event === "SIGNED_OUT") {
          sessionRead = undefined;
          window.dispatchEvent(new Event(googleSessionChangeEvent));
        }
      });
      return auth;
    }).catch((error) => {
      authClient = undefined;
      throw error;
    });
  }
  return authClient;
}

function hasStoredGoogleSession() {
  if (!googleSignInEnabled) return false;
  try {
    return Boolean(window.sessionStorage.getItem(storageKey));
  } catch {
    return false;
  }
}

export function googleVisitorSession(user) {
  const email = normalizeEmail(user?.email);
  const identity = user?.identities?.find(({ provider, identity_data }) =>
    provider === "google" && normalizeEmail(identity_data?.email) === email &&
    identity_data?.email_verified === true,
  );
  if (!email || !user.email_confirmed_at || !identity) {
    throw new Error("Google did not return a verified email address. Choose a verified Google account.");
  }
  if (isMemberEmail(email)) throw new Error("Use Chapter Member Login for this email address.");
  if (isCollegeEmail(email)) throw new Error("Use Student Login for this college email address.");

  const profileName = identity.identity_data.full_name;
  return { email, name: typeof profileName === "string" && profileName.trim() ? profileName.trim() : "Visitor", role: "visitor" };
}

async function verifyGoogleSession(auth) {
  const { data, error } = await auth.getUser();
  if (error || !data?.user) throw new Error("Google sign-in could not be verified. Try signing in again.");
  return googleVisitorSession(data.user);
}

export function readGoogleSession() {
  if (!hasStoredGoogleSession()) return Promise.resolve(null);
  if (!sessionRead) {
    const request = getAuthClient().then(verifyGoogleSession).catch(() => null);
    sessionRead = request;
    void request.then(() => {
      if (sessionRead === request) sessionRead = undefined;
    });
  }
  return sessionRead;
}

export async function startGoogleSignIn() {
  const auth = await getAuthClient();
  const redirectTo = new URL(`${basePath}/login/google/`, window.location.origin).href;
  const { error } = await auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo, queryParams: { prompt: "select_account" } },
  });
  if (error) throw new Error("Google sign-in could not start. Try again.");
}

export async function finishGoogleSignIn(code) {
  const auth = await getAuthClient();
  const { error } = await auth.exchangeCodeForSession(code);
  if (error) throw new Error("This Google sign-in could not be completed. Start again from the sign-in page.");
  sessionRead = undefined;
  try {
    return await verifyGoogleSession(auth);
  } catch (failure) {
    await signOutOfGoogle();
    throw failure;
  }
}

export async function signOutOfGoogle() {
  sessionRead = undefined;
  if (!hasStoredGoogleSession()) return;

  try {
    const auth = await getAuthClient();
    await auth.signOut({ scope: "local" });
  } catch {
    // The browser session must still be cleared when the provider is unavailable.
  } finally {
    try {
      window.sessionStorage.removeItem(storageKey);
    } catch {
      // Browser storage may have become unavailable.
    }
    window.dispatchEvent(new Event(googleSessionChangeEvent));
  }
}
