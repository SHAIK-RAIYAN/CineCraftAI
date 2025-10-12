"use client";

import React from "react";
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

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-white/20 backdrop-blur-md border border-white/30 rounded-lg text-white space-y-4 shadow-lg">
      <div className="text-xl font-bold">Prompt</div>
      <div className=" whitespace-pre-line">{prompt}</div>

      <div className="text-xl font-bold">Generated Script</div>
      <div
        className="prose prose-invert max-w-none whitespace-pre-wrap overflow-auto rounded-md border border-white/20 p-4"
        style={{ maxHeight: 500 }}
        role="region"
        aria-label="Generated script"
        tabIndex={0}>
        <ReactMarkdown>
          {script ? cleanScript(script) : "No script generated yet."}
        </ReactMarkdown>
      </div>
    </div>
  );
};
