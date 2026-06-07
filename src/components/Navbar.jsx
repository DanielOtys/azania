import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const Kente = () => (
  <div className="kente">
    {["#c04a31","#e6a817","#9B7EC8","#3D9970","#c04a31","#e6a817","#9B7EC8","#3D9970"].map((c,i) => (
      <span key={i} style={{ background: c }} />
    ))}
  </div>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = [
    { label: "Explore",  to: "/" },
    { label: "Genres",   to: "/genres" },
    { label: "Schedule", to: "/schedule" },
    { label: "Creators", to: "/creators" },
    { label: "Read",     to: "/series" },
  ];

  return (
    <header
      className="w-full sticky top-0 z-50 border-b border-[#c3c7c8] transition-all duration-300"
      style={{ background: scrolled ? "rgba(249,249,249,0.95)" : "#f9f9f9", backdropFilter: scrolled ? "blur(12px)" : "none", boxShadow: scrolled ? "0 1px 8px rgba(0,0,0,0.06)" : "none" }}
    >
      <div className="flex justify-between items-center h-16 px-6 max-w-container mx-auto">
        <div className="flex items-center gap-8">
          <Link to="/" className="font-display font-bold text-2xl text-ink tracking-tight">AZANIA</Link>
          <nav className="hidden md:flex gap-6 items-center text-sm font-medium">
            {links.map(l => (
              <Link
                key={l.to}
                to={l.to}
                className={`transition-colors ${pathname === l.to ? "text-ink font-bold border-b-2 border-ink pb-1" : "text-muted hover:text-brand"}`}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden lg:flex items-center bg-surface-low rounded-full px-4 py-1.5 border border-divider">
            <span className="material-symbols-outlined text-muted mr-2" style={{ fontSize: 18 }}>search</span>
            <input className="bg-transparent border-none outline-none text-sm w-40 text-ink placeholder:text-faint" placeholder="Search stories…" />
          </div>
          <button className="p-2 hover:bg-surface-container rounded-lg transition-all">
            <span className="material-symbols-outlined text-muted">notifications</span>
          </button>
          <div className="w-8 h-8 rounded-full bg-brand flex items-center justify-center text-white font-bold text-sm font-display cursor-pointer hover:scale-105 transition-transform">
            A
          </div>
        </div>
      </div>
      <Kente />
    </header>
  );
}
