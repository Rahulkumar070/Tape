import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type DotLinkProps = {
  href: string;
  children: ReactNode;
  showDot?: boolean;
  className?: string;
} & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">;

export function DotLink({
  href,
  children,
  showDot = true,
  className = "",
  ...props
}: DotLinkProps) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 text-sm font-medium ${className}`}
      {...props}
    >
      {showDot && (
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full bg-current"
          aria-hidden
        />
      )}
      <span className="border-b border-current/0 pb-0.5 transition-colors duration-300 group-hover:border-current/60">
        {children}
      </span>
    </Link>
  );
}
