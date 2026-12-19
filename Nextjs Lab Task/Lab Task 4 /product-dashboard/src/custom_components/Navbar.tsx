"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "./Button";
import ThemeToggle from "./ThemeToggle";

const links = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "Rendering", href: "/rendering" },
  { name: "About", href: "/about" },
  { name: "Help", href: "/help" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function toggleMenu() {
    setOpen(!open);
  }

  function closeMenu() {
    setOpen(false);
  }

  function isActive(href: string) {
    if (pathname === href) {
      return true;
    }

    if (href !== "/" && pathname.startsWith(href + "/")) {
      return true;
    }

    return false;
  }

  const activeLink = "font-bold underline text-brand dark:text-green-300";
  const normalLink = "hover:underline";

  const menuStyle = open ? "flex" : "hidden";

  return (
    <nav className="border-b border-gray-300 dark:border-gray-700">
      <div className="page-content flex justify-between md:items-center">

        <div>
          <Button
            variant="secondary"
            className="md:hidden"
            onClick={toggleMenu}
            aria-expanded={open}
            aria-controls="nav-links"
          >
            {open ? "Close" : "Menu"}
          </Button>

          <div
            id="nav-links"
            className={`${menuStyle} flex-col gap-4 md:flex md:flex-row`}
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className={isActive(link.href) ? activeLink : normalLink}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <ThemeToggle />
        </div>

      </div>
    </nav>
  );
}