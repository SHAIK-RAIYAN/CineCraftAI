"use client";

import { PlaceholdersAndVanishInput } from "./../../components/ui/placeholders-and-vanish-input";

type Props = {
  onSubmit?: (userPrompt: string) => void | Promise<void>;
};

export function PlaceholdersAndVanishInputDemo({ onSubmit }: Props) {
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
  const _onSubmit = async (userPrompt: string) => {
    console.log("submitted prompt:", userPrompt);
    if (onSubmit) await onSubmit(userPrompt);
  };
  return (
    <div className="h-[10rem] w-1/2 flex flex-col justify-center  items-center px-4">
      <PlaceholdersAndVanishInput
        placeholders={placeholders}
        onChange={handleChange}
        onSubmit={_onSubmit}
      />
    </div>
  );
}
