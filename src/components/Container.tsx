// src/components/Container.tsx
import React from "react";

type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function Container({ children, className = "" }: Props) {
  // Use the tailwind utility, and provide a narrower inner width for reading
  return (
    <div className="container-max">
      <div className={`max-w-[1200px] mx-auto w-full ${className}`}>
        {children}
      </div>
    </div>
  );
}
