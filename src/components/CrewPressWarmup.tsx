"use client";

import { useEffect } from "react";

export function CrewPressWarmup() {
  useEffect(() => {
    const projects = document.getElementById("projects");
    if (!projects || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      // Only wake the public API. The portfolio never needs the response.
      void fetch("https://ai-blog-writing-crew.onrender.com/api/health", {
        mode: "no-cors",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        cache: "no-store",
      }).catch(() => {
        // CrewPress handles its own connection if this hint fails.
      });
    });
    observer.observe(projects);
    return () => observer.disconnect();
  }, []);

  return null;
}
