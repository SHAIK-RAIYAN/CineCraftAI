"use client";

import BackgroundV from "../components/BackgroundV";
import { PlaceholdersAndVanishInputDemo } from "../components/PlaceholdersAndVanishInputDemo";
import { Button } from "./../components/Button";

import { SignInButton } from "@clerk/nextjs";

const page = () => {
  return (
    <div>
      <BackgroundV>
        <div className="absolute top-5 right-5 flex gap-3 z-20">
          <SignInButton mode="modal">
            <Button>Login / Sign Up</Button>
          </SignInButton>
        </div>

        <div className="flex h-screen flex-col justify-center items-center">
          <h1 className="text-6xl font-bold text-white">CineCraft AI</h1>
          <PlaceholdersAndVanishInputDemo />
        </div>
      </BackgroundV>
    </div>
  );
};

export default page;
