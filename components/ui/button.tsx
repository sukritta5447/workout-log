"use client";

import React from "react";
import Link from "next/link";

type ButtonProps = { children: React.ReactNode } & (
  | { href: string; onClick?: never; type?: never; disabled?: never }
  | { href?: never; onClick?: () => void; type?: "button" | "submit" | "reset"; disabled?: boolean }
);

const className = "flex items-center justify-center w-40 px-4 py-2 bg-blue-500 text-white text-center rounded hover:bg-blue-600 transition-colors";

export default function Button({ children, href, onClick, type, disabled }: ButtonProps) {
  if (href !== undefined) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <button onClick={onClick} type={type} disabled={disabled} className={className}>
      {children}
    </button>
  );
}
