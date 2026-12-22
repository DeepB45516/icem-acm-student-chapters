"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { completePortalGoogleSignIn } from "@/auth/portalAuth";
import "../login.css";

async function completeSignIn() {
  const url = new URL(window.location.href);
  const code = url.searchParams.get("code");
  window.history.replaceState(window.history.state, "", url.pathname);
  if (!code || url.searchParams.has("error")) {
    throw new Error("Google sign-in was interrupted. Return to the sign-in page to try again.");
  }
  await completePortalGoogleSignIn(code);
}

export default function GoogleSignInCallback() {
  const router = useRouter();
  const attempt = useRef(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    attempt.current ??= completeSignIn();
    attempt.current.then(() => {
      if (active) router.replace("/dashboard/");
    }, (failure) => {
      if (active) setError(failure.message);
    });
    return () => { active = false; };
  }, [router]);

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <div className="auth-head">
          <h1>Google sign-in</h1>
          {error ? <p role="alert">{error}</p> : <p role="status">Verifying your Google account…</p>}
        </div>
        {error && <Link href="/login/" className="btn btn-outline">Return to Sign In</Link>}
      </div>
    </div>
  );
}
