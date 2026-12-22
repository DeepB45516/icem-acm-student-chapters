"use client";

import { useEffect, useRef, useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmitted(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setSubmitted(false);
      form.reset();
    }, 4000);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="cName">Full Name</label>
        <input type="text" id="cName" name="name" placeholder="Your name" required />
      </div>
      <div className="form-field">
        <label htmlFor="cEmail">Email</label>
        <input type="email" id="cEmail" name="email" placeholder="you@example.com" required />
      </div>
      <div className="form-field">
        <label htmlFor="cSubject">Subject</label>
        <select id="cSubject" name="subject">
          <option>Membership Query</option>
          <option>Event Sponsorship</option>
          <option>Collaboration Proposal</option>
          <option>General Question</option>
        </select>
      </div>
      <div className="form-field">
        <label htmlFor="cMessage">Message</label>
        <textarea id="cMessage" name="message" rows={5} placeholder="How can we help?" required />
      </div>
      <button type="submit" className="btn btn-coral contact-submit">Send Message</button>
      {submitted && <p className="form-feedback" role="status">Thank you for your message!</p>}
    </form>
  );
}
