"use client";

import React from "react";
import Link from "next/link";

type ButtonProps = { children: React.ReactNode } & (
  | { href: string; onClick?: never }
  | { href?: never; onClick: () => void }
);

const className = "flex items-center justify-center w-40 px-4 py-2 bg-blue-500 text-white text-center rounded hover:bg-blue-600 transition-colors";

export default function Button({ children, href, onClick }: ButtonProps) {
  if (href !== undefined) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={className}>
      {children}
    </button>
  );
}
