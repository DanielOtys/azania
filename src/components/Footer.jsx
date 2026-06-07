import { Link } from "react-router-dom";

export default function Footer() {
  const links = ["About","Terms","Privacy","Creator Program","Help Center","Contact"];
  return (
    <footer className="bg-white w-full py-16 border-t border-divider">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 px-6 max-w-container mx-auto">
        <div className="flex flex-col items-center md:items-start">
          <Link to="/" className="font-display font-bold text-xl text-ink mb-1">AZANIA</Link>
          <p className="text-sm text-muted">© 2026 Azania Animation Studios. Celebrating African Stories.</p>
        </div>
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          {links.map(l => (
            <a key={l} href="#" className="text-sm text-muted hover:text-brand transition-colors">{l}</a>
          ))}
        </div>
        <div className="flex gap-3">
          {["share","language"].map(icon => (
            <a key={icon} href="#" className="w-9 h-9 flex items-center justify-center bg-surface-low rounded-lg hover:bg-brand hover:text-white transition-all text-muted">
              <span className="material-symbols-outlined" style={{ fontSize: 20 }}>{icon}</span>
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
