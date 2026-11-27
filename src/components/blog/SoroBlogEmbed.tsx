"use client";

import { useEffect } from "react";

const SORO_EMBED_URL =
  process.env.NEXT_PUBLIC_SORO_EMBED_URL ||
  "https://app.trysoro.com/api/embed/c4224d8d-fd24-4b40-99c8-e84a712cec9e";

export function SoroBlogEmbed() {
  useEffect(() => {
    const soroContainer = document.getElementById("soro-blog");
    if (!soroContainer) return;

    const removeExistingScript = () => {
      const existingScript = document.querySelector(
        `script[src="${SORO_EMBED_URL}"]`
      );
      if (existingScript) {
        existingScript.remove();
      }
    };

    removeExistingScript();
    soroContainer.innerHTML = "";

    const script = document.createElement("script");
    script.src = SORO_EMBED_URL;
    script.defer = true;
    document.body.appendChild(script);

    return () => {
      removeExistingScript();
      soroContainer.innerHTML = "";
    };
  }, []);

  return (
    <section className="bg-white py-20">
      <div className="section-wrap">
        <div className="min-h-[400px]">
          <div id="soro-blog" />
        </div>
      </div>
    </section>
  );
}
