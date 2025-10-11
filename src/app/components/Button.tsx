"use client";
import React from "react";
import { HoverBorderGradient } from "./../../components/ui/hover-border-gradient";

export function Button({
  children,
  className,
  ...props
}: {
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <div className="m-5 flex justify-center text-center active:scale-95">
      <HoverBorderGradient
        containerClassName="rounded-full"
        as="button"
        className={
          "dark:bg-black bg-white text-black dark:text-white flex items-center space-x-2 active:scale-95 " +
          (className ?? "")
        }
        {...props}>
        <span>{children}</span>
      </HoverBorderGradient>
    </div>
  );
}
