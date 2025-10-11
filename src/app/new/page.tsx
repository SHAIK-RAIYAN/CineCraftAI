"use client";

import { useState } from "react";
import BackgroundV from "../components/BackgroundV";
import { PlaceholdersAndVanishInputDemo } from "../components/PlaceholdersAndVanishInputDemo";
import { Button } from "./../components/Button";
import { ScriptDisplay } from "./../components/ScriptDisplay";

import { SignInButton, SignedIn, SignedOut, UserButton } from "@clerk/nextjs";

const page = () => {
  const [prompt, setPrompt] = useState("");
  const [script, setScript] = useState("");

  const handleGenerate = async (userPrompt: string) => {
    setPrompt(userPrompt);
    const response = await fetch("/api/generate-movie-script", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: userPrompt }),
    });
    const data = await response.json();
    setScript(data.script);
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
          <h1 className="text-6xl font-bold text-white">CineCraft AI</h1>
          <PlaceholdersAndVanishInputDemo onSubmit={handleGenerate} />

          {/* show generated script below the input */}
          <div className="w-full flex justify-center mt-8 z-30">
            <ScriptDisplay prompt={prompt} script={script} />
          </div>
        </div>
      </BackgroundV>
    </div>
  );
};

export default page;
