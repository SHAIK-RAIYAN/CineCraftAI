"use client";

import { PlaceholdersAndVanishInput } from "./../../components/ui/placeholders-and-vanish-input";

export function PlaceholdersAndVanishInputDemo() {
  const placeholders = [
    "Generate a sci-fi movie plot about time travel",
    "Write a dialogue between a hero and a villain",
    "Create a movie script about a detective in the future",
    "Suggest a title for a romantic comedy set in space",
    "Write a short scene where the world ends dramatically",
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    console.log(e.target.value);
  };
  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("submitted");
  };
  return (
    <div className="h-[10rem] w-1/2 flex flex-col justify-center  items-center px-4">
      <PlaceholdersAndVanishInput
        placeholders={placeholders}
        onChange={handleChange}
        onSubmit={onSubmit}
      />
    </div>
  );
}
