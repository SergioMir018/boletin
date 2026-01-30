"use client";

import { useTheme } from "next-themes";
import { Button } from "./ui/button";
import { Moon, Settings, Sun } from "lucide-react";
import { NavLink } from "./link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/actual", label: "Semana actual" },
  { href: "/anterior", label: "Semana anterior" },
];

export default function Header() {
  const pathName = usePathname();
  const { theme, setTheme } = useTheme();

  return (
    <header className="w-full flex justify-center p-4 sticky backdrop-blur supports-backdrop-filter:bg-background/60 mb-8">
      <nav className="flex flex-1 justify-between items-center max-w-260">
        <div className="flex gap-6">
          <h1 className="text-2xl font-bold">Boletin Tecnologico</h1>
          <div className="flex gap-2 items-center">
            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                className={pathName.includes(link.href) ? "bg-secondary" : ""}
              >
                {link.label}
              </NavLink>
            ))}
          </div>
        </div>
        <div className="flex gap-3">
          <Button onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? <Moon /> : <Sun />}
          </Button>
          <Button>
            <Settings />
          </Button>
        </div>
      </nav>
    </header>
  );
}
