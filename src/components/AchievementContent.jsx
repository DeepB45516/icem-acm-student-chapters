"use client";

import { FileText } from "lucide-react";
import { contentImage, externalUrl, useStoredContent } from "./useStoredContent";

export function AchievementCards() {
  const achievements = useStoredContent("acm_custom_achievements");
  if (!achievements.length) {
    return <div className="chapter-empty"><h3>No student achievements have been posted.</h3></div>;
  }

  return (
    <div className="achieve-grid">
      {achievements.map((item, index) => (
        <article className="achieve-card" key={item.id ?? index}>
          <span className="badge">{item.badge || item.tag || "Achievement"}</span>
          <h3>{item.title}</h3>
          <p>{item.desc}</p>
          <div className="who">{item.who || item.cohort}</div>
        </article>
      ))}
    </div>
  );
}

export function EventGallery() {
  const uploaded = useStoredContent("acm_custom_gallery");
  const photos = uploaded
    .map((item) => [contentImage(item.image), item.caption || "Chapter Activity"])
    .filter(([image]) => image);

  if (!photos.length) {
    return <div className="chapter-empty"><h3>No event photos have been posted.</h3></div>;
  }

  return (
    <div className="gallery-grid">
      {photos.map(([image, caption], index) => (
        <figure className="gallery-item" key={index}>
          <img src={image} alt={caption} loading="lazy" />
          <figcaption className="gallery-cap">{caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function EventReports() {
  const reports = useStoredContent("acm_custom_reports");
  if (!reports.length) {
    return (
      <div className="chapter-empty">
        <FileText size={23} aria-hidden="true" />
        <h3>No Event Reports Published Yet</h3>
      </div>
    );
  }

  return (
    <div className="report-list">
      {reports.map((report, index) => {
        const link = externalUrl(report.link);
        const email = `mailto:acmstudentchapter@indiraicem.ac.in?subject=${encodeURIComponent("Request: " + report.title)}`;
        return (
          <article className="report-row" key={report.id ?? index}>
            <div className="meta"><b>{report.title}</b><span>{report.meta || "Official Report"}</span></div>
            <a className="btn btn-outline btn-sm" href={link || email} target={link ? "_blank" : undefined} rel={link ? "noopener noreferrer" : undefined}>
              {link ? "View report" : "Request report"}
            </a>
          </article>
        );
      })}
    </div>
  );
}
