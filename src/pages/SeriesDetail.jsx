import { useState, useEffect } from 'react'
import { getEpisodes } from '../data/seriesData'

// episodes loaded dynamically from series.id

const ALSO_LIKED = [
  {
    title: "Spirit of the Delta", sub: "Fantasy · 4.8",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8t2VgsNUPpg4xzqv5hE5Nv1FJPF0VNws8Ug4f2G2xFZbXDSL4osu_kIbUkYJowvv66KK8jthxh7aZAAXPqmB2q3RbQgWCS8R0rsS3IRfWV1vVUYF9XOKlR_tAxu9O6ej7wHxB80GWZnVjz82esR4HvgN4ojy43MF2LgiYANuz2ahSHieMBJEascsqM4hSwMRMg4LOldSoPmEzlRQJgJu7fXcY-v9gmq78DgXHW7VXHCO49-mGhWuHWxdglalG-g96iJ26TMdVyDQ"
  },
  {
    title: "Empire of Salt", sub: "Historical · 4.7",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuClg9a47XQXbIWqWFpRodIqKuKRkpFN-F7kGtx7HFFJ8hCZlW3pVuY4glm0h2CjZgwyoUyLCCohRFppiOpPHgvVbeT_79EPmW-nXIXqhVEDU5iDEC5uZB30-WvN7_WilFHFP1f1jHFRiOHlhoVBbbVS_GMx4FfHR9uyChK7KmOU8T4giSbxF_5ERkJMu0-g5kC179hcZLHgt2DB4z7gcY0dV80lY0pgFc5vQf8eqelGVkYVVhe0X-ESOX_3jUVlZb7r9FiP83IOmvM"
  },
]

export default function SeriesDetail({ series, onBack, onReadClick }) {
  const [saved, setSaved] = useState(false)
  const episodes = getEpisodes(series.id)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [series.id])

  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen">

      {/* HERO — split layout */}
      <section className="relative w-full flex flex-col md:flex-row items-stretch bg-surface-container-lowest" style={{height:"calc(100vh - 64px)"}}>
        {/* Left: cover image */}
        <div className="w-full md:w-1/2 relative h-[300px] md:h-full">
          <img
            className="w-full h-full object-cover"
            src={series.img}
            alt={series.title}
          />
          <div className="absolute inset-0 bg-primary/5" />
        </div>

        {/* Right: meta */}
        <div className="w-full md:w-1/2 flex items-center overflow-y-auto p-gutter md:p-xl">
          <div className="max-w-xl">
            {/* Back */}
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-on-surface-variant hover:text-secondary transition-colors mb-8 font-body-md text-body-md"
            >
              <span className="material-symbols-outlined" style={{fontSize:20}}>arrow_back</span>
              Back
            </button>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-6">
              {series.tags.map(tag => (
                <span key={tag} className="px-3 py-1 rounded-full bg-surface-container border border-outline-variant text-on-surface-variant font-label-sm text-label-sm uppercase tracking-wide">{tag}</span>
              ))}
              <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label-sm text-label-sm flex items-center gap-1">
                <span className="material-symbols-outlined" style={{fontSize:14, fontVariationSettings:"'FILL' 1"}}>star</span> {series.rating}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-display-lg text-display-lg md:text-[56px] leading-tight mb-6 text-on-surface">{series.title}</h1>

            {/* Synopsis */}
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-10 leading-relaxed">{series.synopsis}</p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4">
              <button onClick={onReadClick} className="bg-primary text-on-primary px-8 py-3.5 rounded font-title-md flex items-center gap-2 hover:bg-secondary transition-all active:scale-[0.98]">
                <span className="material-symbols-outlined" style={{fontVariationSettings:"'FILL' 1"}}>play_arrow</span>
                Read First Episode
              </button>
              <button
                onClick={() => setSaved(s => !s)}
                className="border border-outline text-primary bg-transparent px-8 py-3.5 rounded font-title-md hover:bg-surface-container transition-all active:scale-[0.98] flex items-center gap-2"
              >
                <span className="material-symbols-outlined" style={{fontVariationSettings: saved ? "'FILL' 1" : "'FILL' 0"}}>
                  {saved ? "bookmark" : "bookmark_add"}
                </span>
                {saved ? "Saved" : "Add to Library"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* EPISODE LIST */}
      <section className="bg-surface py-xxl">
        <div className="max-w-container-max mx-auto px-gutter">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-gutter">
            <div>
              <h2 className="font-headline-lg text-headline-lg text-on-surface mb-2">Latest Episodes</h2>
              <p className="font-body-md text-body-md text-on-surface-variant">{series.episodeCount} Episodes Available · {series.schedule}</p>
            </div>
            <button className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors py-2 px-4 border border-outline-variant rounded">
              <span className="material-symbols-outlined text-sm">sort</span>
              <span className="font-label-sm text-label-sm">Newest First</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg">
            {episodes.map(ep => (
              <div key={ep.num} className="group cursor-pointer">
                <div className="relative aspect-[16/9] rounded-lg overflow-hidden mb-4 border border-outline-variant bg-surface-container-low" style={{boxShadow:'0 4px 20px -2px rgba(0,0,0,0.05)'}}>
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    src={ep.img}
                    alt={ep.title}
                  />
                  <div onClick={onReadClick} className="absolute inset-0 bg-on-surface/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                    <span className="material-symbols-outlined text-white text-5xl" style={{fontVariationSettings:"'FILL' 1"}}>play_circle</span>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-1 bg-surface-container">
                    <div className="h-full bg-secondary" style={{width:`${ep.progress}%`}} />
                  </div>
                </div>
                <h3 className="font-title-md text-title-md mb-1 text-on-surface group-hover:text-secondary transition-colors">
                  Ep. {ep.num}: {ep.title}
                </h3>
                <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">{ep.date}</p>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="font-title-md text-on-surface-variant hover:text-primary transition-all border border-outline-variant px-12 py-4 rounded hover:bg-surface-container-low">
              View All Episodes
            </button>
          </div>
        </div>
      </section>

      {/* SERIES INFO & SIDEBAR */}
      <section className="bg-surface-container-low py-xxl border-y border-outline-variant/30">
        <div className="max-w-container-max mx-auto px-gutter grid grid-cols-1 lg:grid-cols-3 gap-xl">

          {/* Main info */}
          <div className="lg:col-span-2 bg-surface-container-lowest p-8 md:p-10 rounded border border-outline-variant" style={{boxShadow:'0 4px 20px -2px rgba(0,0,0,0.05)'}}>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-8">Series Information</h2>
            <div className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed space-y-6">
              <p>
                "{series.title}" has redefined storytelling on AZANIA since its debut. Written and illustrated by the visionary studio <span className="text-primary font-bold">{series.creator}</span>, the series brings a distinctive African voice to its genre.
              </p>
              <p>
                The story follows Amara as she navigates New Ife — a multi-layered megalopolis where tech elites live above the cloud layer and communities in the eternal twilight of the ground level preserve ancient traditions. With art that blends Yoruba iconography with high-gloss digital painting, every panel is a statement.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-12 flex flex-wrap gap-gutter">
              {[
                { icon:"person",     label:"Creator",     value:series.creator,    bg:"bg-primary-fixed",   text:"text-on-primary-fixed" },
                { icon:"visibility", label:"Views",       value:series.views,      bg:"bg-secondary-fixed", text:"text-on-secondary-fixed" },
                { icon:"favorite",   label:"Subscribers", value:series.subscribers, bg:"bg-tertiary-fixed",  text:"text-on-tertiary-fixed" },
              ].map(s => (
                <div key={s.label} className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded ${s.bg} flex items-center justify-center ${s.text}`}>
                    <span className="material-symbols-outlined">{s.icon}</span>
                  </div>
                  <div>
                    <p className="text-label-sm font-label-sm text-on-surface-variant uppercase">{s.label}</p>
                    <p className="text-title-md font-title-md text-on-surface">{s.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-lg">
            {/* Readers also liked */}
            <div className="bg-surface-container-lowest p-6 rounded border border-outline-variant" style={{boxShadow:'0 4px 20px -2px rgba(0,0,0,0.05)'}}>
              <h3 className="font-title-md text-title-md text-on-surface mb-6">Readers Also Liked</h3>
              <div className="space-y-6">
                {ALSO_LIKED.map(s => (
                  <div key={s.title} className="flex gap-4 items-center group cursor-pointer">
                    <div className="w-14 rounded overflow-hidden flex-shrink-0 border border-outline-variant" style={{height:56}}>
                      <img className="w-full h-full object-cover" src={s.img} alt={s.title} />
                    </div>
                    <div>
                      <p className="font-title-md text-title-md group-hover:text-secondary transition-colors text-on-surface">{s.title}</p>
                      <p className="text-label-sm font-label-sm text-on-surface-variant">{s.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AZANIA Originals CTA */}
            <div className="bg-primary text-on-primary p-8 rounded relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4">
                <span className="material-symbols-outlined" style={{fontSize:100}}>bolt</span>
              </div>
              <h3 className="font-title-md text-title-md mb-2">AZANIA Originals</h3>
              <p className="font-body-md text-body-md text-on-primary/80 mb-6 leading-relaxed">
                Unlock early access to future episodes by joining the Creator Club.
              </p>
              <button className="w-full bg-surface text-primary py-3 rounded font-title-md hover:bg-secondary-fixed transition-all active:scale-[0.98]">
                Learn More
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-surface-container-lowest w-full py-xxl border-t border-outline-variant">
        <div className="flex flex-col md:flex-row justify-between items-center gap-md px-gutter max-w-container-max mx-auto">
          <div className="flex flex-col items-center md:items-start">
            <h2 className="font-display-lg text-title-md font-bold text-primary mb-2">AZANIA</h2>
            <p className="font-body-md text-body-md text-on-surface-variant">© 2026 Azania Animation Studios. Celebrating African Stories.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {["About Us","Terms of Service","Privacy Policy","Creator Program","Help Center","Contact"].map(l => (
              <a key={l} className="font-body-md text-body-md text-on-surface-variant hover:text-secondary underline transition-all" href="#">{l}</a>
            ))}
          </div>
        </div>
      </footer>

    </div>
  )
}
