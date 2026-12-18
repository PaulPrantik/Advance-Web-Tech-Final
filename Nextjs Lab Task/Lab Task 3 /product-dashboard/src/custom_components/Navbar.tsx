"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "./Button";

const links = [
  { name: "Home", href: "/" },
  { name: "Products", href: "/products" },
  { name: "About", href: "/about" },
  { name: "Help", href: "/help" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="border-b border-gray-300 bg-white dark:bg-gray-900 dark:border-gray-700">
      <div className="mx-auto max-w-[1100px] p-5">
        <Button
          variant="secondary"
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="nav-links"
        >
          {open ? "Close" : "Menu"}
        </Button>

        <div
          id="nav-links"
          className={`${
            open ? "flex" : "hidden"
          } flex-col gap-4 pt-4 sm:gap-5 md:flex md:flex-row md:pt-0 lg:gap-8`}
        >
          {links.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" &&
                pathname.startsWith(link.href + "/"));

            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={
                  isActive
                    ? "font-bold text-brand underline dark:text-green-300"
                    : "hover:underline dark:text-white"
                }
              >
                {link.name}
              </Link>
            );
  })}
        </div>
  </div>
    
    
    </nav>
  );
}