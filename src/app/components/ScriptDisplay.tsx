"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";
import striptags from "striptags";
import ReactMarkdown from "react-markdown";

interface ScriptDisplayProps {
  prompt: string;
  script: string;
}

export const ScriptDisplay: React.FC<ScriptDisplayProps> = ({
  prompt,
  script,
}) => {
  if (!prompt) return null;

  const cleanScript = (text: string) => {
    let cleaned = striptags(text); // remove HTML tags
    cleaned = cleaned.replace(/^>\s?/gm, ""); // remove leading '>'
    return cleaned;
  };

  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!wrapperRef.current || !contentRef.current) return;

    // Create a Lenis instance that controls only the inner container
    const lenis = new Lenis({
      wrapper: wrapperRef.current,
      content: contentRef.current,
      duration: 0.6,
      easing: (t: number) => t,
      lerp: 0.1,
      gestureOrientation: "vertical",
      touchMultiplier: 2,
      wheelMultiplier: 2,
      autoRaf: false,
      allowNestedScroll: true,
    });

    let rafId = 0;
    function loop(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(loop);
    }

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy?.();
    };
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-white/20 backdrop-blur-md border border-white/30 rounded-lg text-white space-y-4 shadow-lg">
      <div className="text-xl font-bold">Prompt</div>
      <div className=" whitespace-pre-line">{prompt}</div>

      <div className="text-xl font-bold">Generated Script</div>
      <div
        ref={wrapperRef}
        className="max-w-none rounded-md border border-white/20"
        style={{ maxHeight: 700, overflow: "hidden" }}
        role="region"
        aria-label="Generated script"
        tabIndex={0}>
        <div
          ref={contentRef}
          className="prose prose-invert p-4 whitespace-pre-wrap">
          <ReactMarkdown>
            {script ? cleanScript(script) : "No script generated yet."}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
};
