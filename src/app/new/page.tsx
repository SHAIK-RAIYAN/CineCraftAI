"use client";

import { useState } from "react";
import BackgroundV from "../components/BackgroundV";
import { PlaceholdersAndVanishInputDemo } from "../components/PlaceholdersAndVanishInputDemo";
import { Button } from "./../components/Button";
import { ScriptDisplay } from "./../components/ScriptDisplay";

import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

const Page = () => {
  const [prompt, setPrompt] = useState("");
  const [script, setScript] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (userPrompt: string) => {
    setPrompt(userPrompt);
    setError(null);
    setLoading(true);
    setScript("");
    try {
      const response = await fetch("/api/generate-movie-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: userPrompt }),
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err?.error || "Generation failed");
      }

      const data = await response.json();
      setScript(data.script || "");
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Failed to generate script");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <BackgroundV>
        <div className="absolute top-5 right-5 flex gap-3 z-20 rounded-full">
          <SignedOut>
            <SignInButton mode="modal">
              <Button>Login / Sign Up</Button>
            </SignInButton>
          </SignedOut>

          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
        </div>

        <div className="flex min-h-screen flex-col justify-center items-center px-4">
          <h1 className="text-8xl font-bold text-white">CineCraft AI</h1>
          <PlaceholdersAndVanishInputDemo onSubmit={handleGenerate} />
          {loading && (
            <div className="mt-4 text-white">Generating script...</div>
          )}
          {error && <div className="mt-4 text-red-400">{error}</div>}

          {script ? (
            <div className="w-full flex justify-center mt-8 z-30">
              <ScriptDisplay prompt={prompt} script={script} />
            </div>
          ) : null}
        </div>
      </BackgroundV>
    </div>
  );
};

export default Page;
