"use client";

import { useEffect } from "react";

// Only load the guide when this app has been launched from the local tour library.
export default function NativeWalkthrough() {
  useEffect(() => {
    if (!["127.0.0.1", "localhost"].includes(window.location.hostname)) return;
    const slug = "render";
    const request = new URLSearchParams(window.location.search).get("walkthrough");
    if (request !== slug && window.sessionStorage.getItem("hq:active") !== slug) return;
    if (document.getElementById("hq-tour-script")) return;
    const script = document.createElement("script");
    script.id = "hq-tour-script";
    script.src = "/hq-tour.js";
    script.onerror = () => script.remove();
    document.head.appendChild(script);
  }, []);
  return null;
}
