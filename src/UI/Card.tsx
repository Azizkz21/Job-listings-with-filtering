import React from "react";

type Props = {
  isFeatured: boolean;
  children: React.ReactNode;
};

export default function Card({ isFeatured, children }: Props) {
  return (
    <li
      className={`shadow-card mx-auto my-0 flex w-full max-w-5xl flex-col  flex-wrap items-center justify-between gap-4 relative rounded-md border-l-4 bg-white p-6 lg:flex-row lg:gap-2 ${isFeatured ? "border-primary" : "border-white"}`}
    >
      {children}
    </li>
  );
}
