"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { User, Zap, Eye, EyeOff, CheckCircle2, Lock, Mail } from "lucide-react";
import { asset } from "@/components/siteAssets";
import { collegeAuthEnabled, googleSignInEnabled, signInToPortal, startGoogleSignIn } from "@/auth/portalAuth";
import "./login.css";

const loginTabs = [
  { id: "student", label: "Student Login", icon: User },
  { id: "member", label: "Chapter Member Login", icon: Zap },
];

const loginCopy = {
  student: {
    section: "Student Portal",
    title: "Student User Sign In",
    description: "Access workshop registrations, hackathon teams, and view department circulars.",
    submitLabel: "Sign In as Student User",
  },
  member: {
    section: "Member Portal",
    title: "Chapter Member Sign In",
    description: "Sign in with the email address on the chapter member roster.",
    submitLabel: "Sign In as Chapter Member",
  },
  register: {
    section: "Chapter Membership",
    title: "Join the ICEM ACM Chapter",
    description: "Register for workshops, chapter events, and member resources.",
    submitLabel: "Complete Free Membership",
  },
};

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [activeTab, setActiveTab] = useState("student");

  const [showPassword, setShowPassword] = useState(false);

  // Status & Notification
  const [toastMessage, setToastMessage] = useState("");
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [forgotPasswordNotice, setForgotPasswordNotice] = useState(false);

  // Sync tab from URL ?tab=...
  useEffect(() => {
    const tabParam = searchParams.get("tab") || searchParams.get("role");
    if (tabParam === "register" || tabParam === "membership") {
      setActiveTab("register");
    } else if (tabParam === "member" || tabParam === "leadership") {
      setActiveTab("member");
    } else {
      setActiveTab("student");
    }
  }, [searchParams]);

  // Handle Tab Switch
  const switchTab = (tab) => {
    if (isSubmitting) return;
    setActiveTab(tab);
    setToastMessage("");
    setFormError("");
    setForgotPasswordNotice(false);
  };

  const runSignIn = async (action) => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setFormError("");
    try {
      const message = await action();
      if (message) {
        setToastMessage(message);
        setTimeout(() => {
          setIsSubmitting(false);
          router.push("/dashboard/");
        }, 900);
      }
    } catch (error) {
      setFormError(error.message);
      setIsSubmitting(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    return runSignIn(() => signInToPortal({
      mode: activeTab,
      email: fields.get("email"),
      password: fields.get("password"),
      name: fields.get("name"),
      academicYear: fields.get("academicYear"),
      rememberMe: fields.has("remember"),
      acceptedEthics: fields.has("acceptedEthics"),
    }));
  };

  const isRegister = activeTab === "register";
  const isMember = activeTab === "member";
  const copy = loginCopy[activeTab];

  return (
    <div className="auth-wrapper">
      <div className="auth-ambient" aria-hidden="true" />
      <div className="auth-card">
        <div className="auth-crest-badge">
          <div className="auth-crest-logos">
            <img src={asset("indira-college-logo.png")} alt="Indira College of Engineering & Management" />
            <span aria-hidden="true" />
            <img src={asset("acm-icem-logo.png")} alt="ICEM ACM Student Chapter" />
          </div>
          <div>
            <b>Indira College of Engineering &amp; Management</b>
            <small>ACM Student Chapter</small>
          </div>
        </div>

        <div className="auth-tabs" role="group" aria-label="Sign-in role">
          {loginTabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`auth-tab${activeTab === id ? " active" : ""}`}
              aria-pressed={activeTab === id}
              onClick={() => switchTab(id)}
              disabled={isSubmitting}
            >
              <Icon size={14} aria-hidden="true" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="auth-head">
          <span className="hero-eyebrow"><span className="dot" /> {copy.section}</span>
          <h1>{copy.title}</h1>
          <p>{copy.description}</p>
        </div>

        {forgotPasswordNotice && (
          <div className="auth-notice" role="status">
            <b>Password Assistance</b>
            <p>Contact the chapter desk at <a href="mailto:acm.chapter@icem.ac.in">acm.chapter@icem.ac.in</a> or visit the department secretariat with your college PRN ID.</p>
          </div>
        )}

        <form onSubmit={handleSubmit} aria-busy={isSubmitting}>
          <div className="form-group" hidden={!isRegister}>
            <label className="form-label" htmlFor="login-name">Full Name</label>
            <input id="login-name" name="name" className="form-input" autoComplete="name" disabled={!isRegister} required />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="login-email">
              {isMember ? "Registered Email Address" : <>College Email Address <span className="auth-hint">(@indiraicem.ac.in)</span></>}
            </label>
            <div className="input-container">
              <span className="input-icon"><Mail aria-hidden="true" /></span>
              <input className="form-input" type="email" id="login-email" name="email" autoComplete="username" placeholder="Enter your registered email address" onChange={() => setFormError("")} required />
            </div>
          </div>
          <div className="form-group" hidden={!isRegister}>
            <label className="form-label" htmlFor="login-year">Academic Year</label>
            <select id="login-year" name="academicYear" className="form-input" defaultValue="" disabled={!isRegister} required>
              <option value="">Select your current year</option>
              <option>First Year (FE)</option>
              <option>Second Year (SE)</option>
              <option>Third Year (TE)</option>
              <option>Final Year (BE)</option>
            </select>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="login-password">{isRegister ? "Create Password" : "Password"}</label>
            <div className="input-container">
              <span className="input-icon"><Lock aria-hidden="true" /></span>
              <input className="form-input" id="login-password" name="password" type={showPassword ? "text" : "password"} autoComplete={isRegister ? "new-password" : "current-password"} placeholder="••••••••" required={isRegister || collegeAuthEnabled} />
              <button type="button" className="btn-toggle-pwd" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
              </button>
            </div>
          </div>

          <div className="form-meta" hidden={!isRegister}>
            <label className="remember-label">
              <input type="checkbox" name="acceptedEthics" disabled={!isRegister} defaultChecked required />
              <span>I agree to follow the <a href="https://www.acm.org/code-of-ethics" className="forgot-link" target="_blank" rel="noreferrer">ACM Code of Ethics</a>.</span>
            </label>
          </div>
          <div className="form-meta" hidden={isRegister}>
            <label className="remember-label">
              <input type="checkbox" name="remember" disabled={isRegister} defaultChecked />
              Remember me
            </label>
            <button type="button" className="forgot-link" onClick={() => setForgotPasswordNotice(!forgotPasswordNotice)} aria-expanded={forgotPasswordNotice}>Forgot password?</button>
          </div>
          {formError && <div className="auth-notice" role="alert">{formError}</div>}
          <button type="submit" className="btn btn-coral btn-login-submit" disabled={isSubmitting}>
            {isSubmitting ? "Signing in…" : copy.submitLabel}
          </button>
        </form>

        {!isRegister && !isMember && (
          <div className="google-sign-in">
            <button
              type="button"
              className="google-sign-in-button"
              aria-describedby="google-sign-in-help"
              disabled={isSubmitting || !googleSignInEnabled}
              onClick={() => runSignIn(startGoogleSignIn)}
            >
              <img src="https://developers.google.com/static/identity/images/g-logo.png" alt="" width="18" height="18" />
              Continue with Google
            </button>
            <p id="google-sign-in-help" className="auth-hint">
              {googleSignInEnabled ? "For non-college email addresses." : "Google sign-in is currently unavailable."}
            </p>
          </div>
        )}
        <div className="card-bottom">
          {isRegister ? <button type="button" onClick={() => switchTab("student")}>Back to sign in</button> : (
            <>
              <span>Want to join the ICEM ACM Chapter?</span>
              <button type="button" onClick={() => switchTab("register")}>Register for chapter access</button>
              <Link href="/membership/">Explore membership</Link>
            </>
          )}
        </div>
      </div>
      <div className={`toast${toastMessage ? " show" : ""}`} role="status" aria-live="polite">
        {toastMessage && <><CheckCircle2 aria-hidden="true" /><span>{toastMessage}</span></>}
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="auth-wrapper" role="status">Loading Chapter Authentication…</div>}>
      <LoginFormContent />
    </Suspense>
  );
}
