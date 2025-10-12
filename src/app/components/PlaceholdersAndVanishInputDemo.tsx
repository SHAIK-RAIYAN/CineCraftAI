"use client";

import { PlaceholdersAndVanishInput } from "./../../components/ui/placeholders-and-vanish-input";

type Props = {
  onSubmit?: (userPrompt: string) => void | Promise<void>;
};

export function PlaceholdersAndVanishInputDemo({ onSubmit }: Props) {
  const placeholders = [
    "A classic Mumbai gangster film, but the gangster is an AI that has escaped into the city's digital infrastructure, and the relentless cop hunting it is the same programmer who created it.",
    "A historical epic set during the Indian Emergency in the 1970s, but it's a tense spy thriller about a RAW agent who must uncover a conspiracy within the government before she's silenced forever.",
    "A gritty, fast-paced thriller in the style of a Lokesh Kanagaraj film, about a disgraced lorry driver who gets entangled with a powerful drug syndicate after discovering a hidden compartment in his truck on the highway between Chennai and Bangalore.",
    "A mind-bending psychological horror story like a Satyajit Ray mystery, where a famous author in a remote Darjeeling bungalow begins to find that the terrifying events of his new novel are happening to him in real life.",
    "What if an old, forgotten Kathakali dancer in a small Kerala village is the only one who knows a secret series of movements that can stop a supernatural entity from awakening and consuming the village during the monsoon?",
    "An ambitious street food vendor from Chandni Chowk, Delhi, becomes an overnight sensation but gets into deep trouble when she realizes her secret family recipe was stolen from a powerful and vengeful crime family.",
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
