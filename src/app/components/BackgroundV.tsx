"use client";

import { Component } from "../../components/etheral-shadow";

const BackgroundV = ({ children }: { children?: React.ReactNode }) => {
  return (
    <>
      <div className="fixed inset-0 -z-10">
        <Component
          color="rgba(128, 128, 128, 1)"
          animation={{ scale: 100, speed: 90 }}
          noise={{ opacity: 1, scale: 1.2 }}
          sizing="fill"
        />
      </div>
      <div className="relative z-10">{children}</div>
    </>
  );
};

export default BackgroundV;
