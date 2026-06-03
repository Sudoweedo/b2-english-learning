"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/flashcards", label: "Flashcards", icon: "🃏" },
  { href: "/grammar", label: "Grammar", icon: "📝" },
  { href: "/finance", label: "Finance", icon: "💼" },
  { href: "/interview", label: "Interview", icon: "🎙️" },
  { href: "/writing", label: "Writing", icon: "✍️" },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="bg-blue-700 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">🎓</span>
          <span className="text-white font-bold text-lg tracking-tight">
            B2 English Academy
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                pathname === link.href
                  ? "bg-white text-blue-700"
                  : "text-blue-100 hover:bg-blue-600"
              }`}
            >
              <span>{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>
        {/* Mobile nav */}
        <nav className="md:hidden flex gap-1 overflow-x-auto">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex flex-col items-center px-2 py-1 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                pathname === link.href
                  ? "bg-white text-blue-700"
                  : "text-blue-100 hover:bg-blue-600"
              }`}
            >
              <span className="text-base">{link.icon}</span>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
