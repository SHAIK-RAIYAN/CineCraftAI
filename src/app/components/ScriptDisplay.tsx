"use client";

import React from "react";

interface ScriptDisplayProps {
  prompt: string;
  script: string;
}

export const ScriptDisplay: React.FC<ScriptDisplayProps> = ({
  prompt,
  script,
}) => {
  if (!prompt) return null;

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-white/20 backdrop-blur-md border border-white/30 rounded-lg text-white space-y-4 shadow-lg">
      <div className="text-xl font-bold">Prompt</div>
      <div className=" whitespace-pre-line">{prompt}</div>

      <div className="text-xl font-bold">Generated Script</div>
      <div className="whitespace-pre-line">
        {script || "No script generated yet."}
      </div>
    </div>
  );
};
