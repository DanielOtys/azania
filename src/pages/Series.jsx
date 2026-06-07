import { useState } from "react";
import { Link } from "react-router-dom";
import { IMAGES } from "../data/series";

const CHAPTERS = [
  { num: 47, title: "The Waking God",      date: "May 26, 2026", views: "48K", likes: "12K", isNew: true },
  { num: 46, title: "Circuits & Shrines",  date: "May 19, 2026", views: "82K", likes: "21K", isNew: false },
  { num: 45, title: "The Iron Veil, Pt II",date: "May 12, 2026", views: "95K", likes: "28K", isNew: false },
  { num: 44, title: "The Iron Veil, Pt I", date: "May 5, 2026",  views: "110K",likes: "34K", isNew: false },
  { num: 43, title: "Blood & Circuit",     date: "Apr 28, 2026", views: "125K",likes: "41K", isNew: false },
  { num: 42, title: "Ogun's Blessing",     date: "Apr 21, 2026", views: "130K",likes: "45K", isNew: false },
];

const TABS = ["Chapters","About","Creator","Community"];

const RELATED = [
  { title: "Spirit of the Delta", genre: "Fantasy",  img: IMAGES.spiritDelta },
  { title: "Sandstorm Racers",    genre: "Action",   img: IMAGES.sandstorm },
  { title: "Night Shade",         genre: "Thriller", img: IMAGES.nightShade },
  { title: "Chroma Pulse",        genre: "Sci-Fi",   img: IMAGES.chromaPulse },
];

export default function Series() {
  const [activeTab, setActiveTab] = useState("Chapters");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <main>
      {/* Hero */}
      <section className="max-w-container mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row gap-10 md:gap-14 items-start">
          {/* Cover */}
          <div className="flex-none mx-auto md:mx-0 w-[220px]">
            <div className="relative">
              <img
                src={IMAGES.neonOba}
                alt="Neon Oba cover"
                className="w-full rounded-xl"
                style={{ aspectRatio:"3/4", objectFit:"cover", boxShadow:"0 16px 48px rgba(192,74,49,0.22)", border:"2px solid #ffd4c4" }}
              />
              <div className="absolute top-3 left-3 bg-brand text-white text-xs px-2.5 py-1 rounded font-semibold uppercase tracking-wider">
                AZANIA ORIGINAL
              </div>
            </div>
          </div>

          {/* Meta */}
          <div className="flex-1 min-w-0">
            {/* Kente accent */}
            <div className="kente mb-5" style={{ width: 80 }}>
              {["#c04a31","#e6a817","#9B7EC8","#3D9970"].map((c,i) => <span key={i} style={{ background: c }} />)}
            </div>

            {/* Genre pills */}
            <div className="flex flex-wrap gap-2 mb-4">
              {[["Afrofuturism","#f3efff","#9B7EC8"],["Action","#edfaf3","#3D9970"],["Sci-Fi","#fff0eb","#c04a31"]].map(([label,bg,color]) => (
                <span key={label} className="text-xs px-3 py-1 rounded-full font-bold uppercase tracking-widest" style={{ background: bg, color }}>
                  {label}
                </span>
              ))}
            </div>

            <h1 className="font-display font-bold text-ink mb-2" style={{ fontSize:"clamp(32px,5vw,52px)", lineHeight:1.1 }}>
              Neon <span className="text-brand italic">Oba</span>
            </h1>
            <p className="text-muted italic text-lg mb-5">When the old gods wake in a city that's forgotten them, one warrior must choose between legacy and survival.</p>

            {/* Stats */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted font-body mb-5">
              <span className="flex items-center gap-1"><span style={{ color:"#e6a817" }}>★</span> 9.4</span>
              <span className="text-divider">·</span>
              <span>👁 1.2M reads</span>
              <span className="text-divider">·</span>
              <span>♥ 847K likes</span>
              <span className="text-divider">·</span>
              <span>47 Chapters</span>
              <span className="text-divider">·</span>
              <span className="text-brand font-bold">Updates Mondays</span>
            </div>

            {/* Languages */}
            <div className="flex items-center gap-2 mb-7">
              <span className="text-xs text-faint uppercase tracking-widest">Language</span>
              {["YOR","ENG","FR"].map(l => (
                <span key={l} className="bg-brand-light border border-brand-mid text-brand text-xs px-3 py-1 rounded-full font-semibold">{l}</span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-7">
              <Link to="/reader" className="flex items-center gap-2 bg-ink text-white font-semibold px-7 py-3 rounded-lg hover:bg-brand transition-colors text-sm">
                Start Reading Ch.1
                <span className="material-symbols-outlined" style={{ fontSize: 18 }}>arrow_forward</span>
              </Link>
              <button
                onClick={() => setSubscribed(s => !s)}
                className={`flex items-center gap-2 border font-semibold px-7 py-3 rounded-lg transition-colors text-sm ${subscribed ? "bg-brand-light border-brand text-brand" : "border-brand text-brand hover:bg-brand-light"}`}
              >
                <span className="material-symbols-outlined" style={{ fontSize: 18, fontVariationSettings: subscribed ? "'FILL' 1" : "'FILL' 0" }}>notifications</span>
                {subscribed ? "Subscribed" : "Subscribe"}
              </button>
            </div>

            {/* Creator */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-brand-mid flex-shrink-0">
                <img src={IMAGES.spiritDelta} alt="Creator" className="w-full h-full object-cover" />
              </div>
              <span className="text-sm text-muted">by <strong className="text-ink">Kintu Animation</strong></span>
              <a href="#" className="text-xs text-brand font-bold hover:underline ml-1">Follow</a>
            </div>
          </div>
        </div>
      </section>

      {/* Kente divider */}
      <div className="kente">
        {["#c04a31","#e6a817","#9B7EC8","#3D9970"].map((c,i) => <span key={i} style={{ background: c }} />)}
      </div>

      {/* Sticky tabs */}
      <div className="sticky top-16 z-40 bg-white border-b border-divider">
        <div className="max-w-container mx-auto px-6 flex gap-0 overflow-x-auto hide-scrollbar">
          {TABS.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-xs font-semibold uppercase tracking-widest px-5 py-4 whitespace-nowrap transition-colors flex items-center gap-2 ${
                activeTab === tab
                  ? "text-brand border-b-[3px] border-brand"
                  : "text-muted border-b-[3px] border-transparent hover:text-ink"
              }`}
            >
              {tab}
              {tab === "Chapters" && (
                <span className="bg-brand-light text-brand text-[10px] font-bold px-2 py-0.5 rounded-full">47</span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Tab content */}
      <div className="max-w-container mx-auto px-6 py-8">

        {activeTab === "Chapters" && (
          <div>
            {/* Continue banner */}
            <div className="bg-brand-light border border-brand-mid rounded-xl px-5 py-3.5 mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-brand" style={{ fontSize: 20 }}>bookmark</span>
                <span className="text-sm text-ink">You're on <strong>Chapter 12 — The Iron Veil</strong></span>
              </div>
              <Link to="/reader" className="text-xs text-brand font-bold hover:underline flex items-center gap-1">
                Continue <span className="material-symbols-outlined" style={{ fontSize: 15 }}>arrow_forward</span>
              </Link>
            </div>

            {/* Chapter list */}
            <div className="rounded-xl border border-divider overflow-hidden">
              <div className="px-5 py-2.5 bg-surface-low border-b border-divider">
                <span className="text-xs text-faint uppercase tracking-widest">This Week</span>
              </div>
              {CHAPTERS.slice(0,2).map(ch => <ChapterRow key={ch.num} ch={ch} />)}
              <div className="px-5 py-2.5 bg-surface-low border-y border-divider">
                <span className="text-xs text-faint uppercase tracking-widest">Earlier</span>
              </div>
              {CHAPTERS.slice(2).map(ch => <ChapterRow key={ch.num} ch={ch} />)}
            </div>

            <div className="text-center mt-8">
              <button className="border border-brand text-brand text-xs font-bold uppercase tracking-widest px-8 py-3 rounded-lg hover:bg-brand-light transition-colors">
                Load all 47 chapters
              </button>
            </div>
          </div>
        )}

        {activeTab === "About" && (
          <div className="max-w-2xl space-y-5">
            <h2 className="font-display font-bold text-2xl text-ink">About Neon Oba</h2>
            <p className="text-muted leading-relaxed">In the gleaming megalopolis of New Ife — a city of thirty million souls suspended between the ancient and the algorithmic — the old Yoruba gods have begun to wake. The orishas, long dormant inside digital infrastructure, are bleeding back into the physical world through glitched screens and fractured streetlights.</p>
            <p className="text-muted leading-relaxed">Amara, a cyber-security analyst by day and shrine keeper by family obligation, discovers she alone can see the gods' digital forms. Thrust between two worlds, she must navigate corporate conspiracies, divine politics, and her own unresolved grief.</p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              {[["Genre","Afrofuturism · Action"],["Schedule","Every Monday"],["Started","March 2025"],["Status","Ongoing"]].map(([k,v]) => (
                <div key={k} className="bg-surface-low rounded-xl p-4 border border-divider">
                  <p className="text-xs text-faint uppercase tracking-widest mb-1">{k}</p>
                  <p className="font-display font-bold text-ink">{v}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "Creator" && (
          <div className="flex flex-col sm:flex-row gap-8 items-start max-w-2xl">
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-brand-mid flex-shrink-0">
              <img src={IMAGES.spiritDelta} alt="Kintu" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="font-display font-bold text-2xl text-ink mb-1">Kintu Animation</h3>
              <p className="text-xs text-faint uppercase tracking-wide mb-3">Kampala, Uganda · 142K followers</p>
              <p className="text-muted leading-relaxed mb-4">A seventeen-person studio from Nakawa drawing from Buganda oral tradition. Three Annecy nominations. Always independently owned.</p>
              <button className="bg-ink text-white font-semibold px-6 py-2.5 rounded-lg text-sm hover:bg-brand transition-colors">Follow Studio</button>
            </div>
          </div>
        )}

        {activeTab === "Community" && (
          <div className="max-w-2xl space-y-4">
            <h2 className="font-display font-bold text-2xl text-ink mb-6">Community · 2,341 comments</h2>
            {[
              { user:"Adaeze_O", time:"2h ago", color:"#fff0eb", textColor:"#c04a31", text:"Chapter 47 just broke me. The panel where she looks at her mother's shrine — I was not ready.", likes:"847" },
              { user:"Kofi_D",   time:"5h ago", color:"#edfaf3", textColor:"#3D9970", text:"The forge scene rendered as a data-centre was exactly right. Kintu are untouchable right now.", likes:"612" },
              { user:"makena.k", time:"8h ago", color:"#f3efff", textColor:"#9B7EC8", text:`"That's not a signal. That's a prayer." — line of the year.`, likes:"441" },
            ].map(c => (
              <div key={c.user} className="border border-divider rounded-xl p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center font-display font-bold text-sm" style={{ background: c.color, color: c.textColor }}>
                    {c.user[0].toUpperCase()}
                  </div>
                  <span className="font-display font-bold text-sm">{c.user}</span>
                  <span className="text-xs text-faint">{c.time}</span>
                </div>
                <p className="text-sm text-muted">{c.text}</p>
                <p className="text-xs text-faint mt-3">♥ {c.likes} likes</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* More like this */}
      <div className="border-t border-divider py-12 bg-surface-low">
        <div className="max-w-container mx-auto px-6">
          <h3 className="font-display font-bold text-2xl text-ink mb-8">More Like This</h3>
          <div className="flex gap-5 overflow-x-auto hide-scrollbar pb-4">
            {RELATED.map(s => (
              <Link to="/series" key={s.title} className="flex-none w-40 group block">
                <div className="aspect-[3/4] rounded-xl overflow-hidden border border-divider mb-3 transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h4 className="font-display font-bold text-sm group-hover:text-brand transition-colors truncate">{s.title}</h4>
                <p className="text-xs text-faint mt-0.5 uppercase">{s.genre}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}

function ChapterRow({ ch }) {
  return (
    <Link
      to="/reader"
      className="flex items-center gap-4 px-5 py-4 border-b border-divider last:border-0 hover:bg-brand-light transition-colors group"
      style={{ borderLeft: "3px solid transparent" }}
      onMouseEnter={e => e.currentTarget.style.borderLeftColor = "#c04a31"}
      onMouseLeave={e => e.currentTarget.style.borderLeftColor = "transparent"}
    >
      <div className="flex-none w-20 h-[45px] rounded-lg overflow-hidden border border-divider">
        <img src={IMAGES.neonOba} alt="" className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-[11px] text-faint uppercase tracking-wide">Ch. {ch.num}</p>
        <p className="font-display font-semibold text-sm text-ink truncate">{ch.title}</p>
        <p className="text-xs text-faint mt-0.5">{ch.date}</p>
      </div>
      <div className="flex-none flex items-center gap-3 text-faint text-[11px]">
        <span>👁 {ch.views}</span>
        <span>♥ {ch.likes}</span>
        {ch.isNew && <span className="bg-gold text-ink font-bold text-[10px] px-2 py-0.5 rounded uppercase">NEW</span>}
      </div>
    </Link>
  );
}
