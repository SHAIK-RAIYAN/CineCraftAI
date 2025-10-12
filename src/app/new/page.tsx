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

  // New state for storyboard images
  const [storyboardImages, setStoryboardImages] = useState<string[]>([]);
  const [isGeneratingStoryboard, setIsGeneratingStoryboard] = useState(false);

  const handleGenerateScript = async (userPrompt: string) => {
    setPrompt(userPrompt);
    setError(null);
    setLoading(true);
    setScript("");
    setStoryboardImages([]);

    try {
      const response = await fetch("/api/generate-movie-script", {
        // Corrected endpoint
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: userPrompt }),
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err?.error || "Script generation failed");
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

  const handleGenerateStoryboard = async () => {
    if (!script) return;
    setIsGeneratingStoryboard(true);
    setError(null);
    setStoryboardImages([]);

    try {
      const response = await fetch("/api/generate-storyboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ script }),
      });

      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err?.error || "Storyboard generation failed");
      }

      const data = await response.json();
      setStoryboardImages(data.images || []);
    } catch (err: any) {
      console.error(err);
      setError(err?.message || "Failed to generate storyboard");
    } finally {
      setIsGeneratingStoryboard(false);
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
          <PlaceholdersAndVanishInputDemo onSubmit={handleGenerateScript} />

          {loading && (
            <div className="mt-4 text-white">Generating script...</div>
          )}
          {error && <div className="mt-4 text-red-400">{error}</div>}

          {script && !loading && (
            <div className="w-full flex flex-col items-center mt-8 z-30">

              {/* Script Display Section */}
              <div className="w-full flex justify-center mt-8">
                <ScriptDisplay prompt={prompt} script={script} />
              </div>
              {/* Storyboard Section */}
              <div className="w-full max-w-4xl">
                <Button
                  onClick={handleGenerateStoryboard}
                  disabled={isGeneratingStoryboard}>
                  {isGeneratingStoryboard
                    ? "Generating Storyboard..."
                    : "Generate Storyboard"}
                </Button>

                {isGeneratingStoryboard && (
                  <div className="mt-4 text-white">
                    Analyzing script and creating images...
                  </div>
                )}

                {storyboardImages.length > 0 && (
                  <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    {storyboardImages.map((image, index) => (
                      <div
                        key={index}
                        className="bg-white/10 p-2 rounded-lg shadow-lg">
                        <img
                          src={image}
                          alt={`Storyboard panel ${index + 1}`}
                          className="w-full h-auto rounded-md"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </BackgroundV>
    </div>
  );
};

export default Page;
