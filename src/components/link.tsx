import { cn } from "@/lib/utils";
import Link from "next/link";

type CustomLinkProps = {
  href: string;
  children: React.ReactNode;
  className?: string;
};

export function NavLink({ href, children, className }: CustomLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "px-4 rounded-md py-1.5 hover:bg-secondary/50 tracking-tight transition-colors",
        className,
      )}
    >
      {children}
    </Link>
  );
}
