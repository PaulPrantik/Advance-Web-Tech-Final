"use client";

import Button from "./Button";

export default function ThemeToggle() {
  function toggleTheme() {
    const html = document.documentElement;
    const isDark = html.classList.toggle("dark");

    localStorage.setItem("theme", isDark ? "dark" : "light");
  }

  return (
    <Button variant="secondary" onClick={toggleTheme}>
      <span className="dark:hidden">Dark Mode</span>
      <span className="hidden dark:inline">Light Mode</span>
    </Button>
  );
}