"use client";

import { useEffect, useState } from "react";

export function getStoredContent(key) {
  try {
    const value = JSON.parse(window.localStorage.getItem(key));
    return Array.isArray(value) ? value.filter((item) => item && typeof item === "object" && !Array.isArray(item)) : [];
  } catch {
    return [];
  }
}

export function useStoredContent(key) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    function refresh(event) {
      if (event?.type === "storage" && event.key && event.key !== key) return;
      setItems(getStoredContent(key));
    }

    refresh();
    window.addEventListener("storage", refresh);
    window.addEventListener("pageshow", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      window.removeEventListener("storage", refresh);
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, [key]);

  return items;
}

export function externalUrl(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol === "https:" || url.protocol === "http:") return url.href;
  } catch {}
  return null;
}

export function contentImage(value) {
  if (typeof value === "string" && /^data:image\/(?:png|jpeg|webp|gif);base64,/i.test(value)) return value;
  return externalUrl(value);
}
