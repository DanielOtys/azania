import { IMAGES } from '../data/series'

const GENRE_SERIES = {
  "Afrofuturism":  [
    { title:"Neon Oba",            sub:"1.2M reads", img:IMAGES.neonOba },
    { title:"Sandstorm Racers",    sub:"640K reads", img:IMAGES.sandstorm },
    { title:"Night Shade",         sub:"205K reads", img:IMAGES.nightShade },
    { title:"Empire of Salt",      sub:"720K reads", img:IMAGES.empireSalt },
    { title:"Spirit of the Delta", sub:"980K reads", img:IMAGES.spiritDelta },
    { title:"Market Day Chronicles",sub:"850K reads",img:IMAGES.marketDay },
  ],
  "Mythology":     [
    { title:"Spirit of the Delta", sub:"980K reads", img:IMAGES.spiritDelta },
    { title:"Neon Oba",            sub:"1.2M reads", img:IMAGES.neonOba },
    { title:"Empire of Salt",      sub:"720K reads", img:IMAGES.empireSalt },
    { title:"Night Shade",         sub:"205K reads", img:IMAGES.nightShade },
    { title:"Sandstorm Racers",    sub:"640K reads", img:IMAGES.sandstorm },
    { title:"Market Day Chronicles",sub:"850K reads",img:IMAGES.marketDay },
  ],
  "Action":        [
    { title:"Sandstorm Racers",    sub:"640K reads", img:IMAGES.sandstorm },
    { title:"Neon Oba",            sub:"1.2M reads", img:IMAGES.neonOba },
    { title:"Night Shade",         sub:"205K reads", img:IMAGES.nightShade },
    { title:"Market Day Chronicles",sub:"850K reads",img:IMAGES.marketDay },
    { title:"Spirit of the Delta", sub:"980K reads", img:IMAGES.spiritDelta },
    { title:"Empire of Salt",      sub:"720K reads", img:IMAGES.empireSalt },
  ],
  "Fantasy":       [
    { title:"Spirit of the Delta", sub:"980K reads", img:IMAGES.spiritDelta },
    { title:"Empire of Salt",      sub:"720K reads", img:IMAGES.empireSalt },
    { title:"Neon Oba",            sub:"1.2M reads", img:IMAGES.neonOba },
    { title:"Night Shade",         sub:"205K reads", img:IMAGES.nightShade },
    { title:"Sandstorm Racers",    sub:"640K reads", img:IMAGES.sandstorm },
    { title:"Market Day Chronicles",sub:"850K reads",img:IMAGES.marketDay },
  ],
  "Drama":         [
    { title:"Market Day Chronicles",sub:"850K reads",img:IMAGES.marketDay },
    { title:"Empire of Salt",      sub:"720K reads", img:IMAGES.empireSalt },
    { title:"Night Shade",         sub:"205K reads", img:IMAGES.nightShade },
    { title:"Spirit of the Delta", sub:"980K reads", img:IMAGES.spiritDelta },
    { title:"Neon Oba",            sub:"1.2M reads", img:IMAGES.neonOba },
    { title:"Sandstorm Racers",    sub:"640K reads", img:IMAGES.sandstorm },
  ],
}

// Default fallback for genres not explicitly listed
const DEFAULT = [
  { title:"Neon Oba",            sub:"1.2M reads", img:IMAGES.neonOba },
  { title:"Spirit of the Delta", sub:"980K reads", img:IMAGES.spiritDelta },
  { title:"Market Day Chronicles",sub:"850K reads",img:IMAGES.marketDay },
  { title:"Empire of Salt",      sub:"720K reads", img:IMAGES.empireSalt },
  { title:"Sandstorm Racers",    sub:"640K reads", img:IMAGES.sandstorm },
  { title:"Night Shade",         sub:"205K reads", img:IMAGES.nightShade },
]

export default function GenrePage({ genre, onBack }) {
  const series = GENRE_SERIES[genre] || DEFAULT

  return (
    <div className="bg-background min-h-screen">
      <div className="max-w-container-max mx-auto px-gutter py-xxl">

        {/* Header */}
        <div className="flex items-center gap-4 mb-xl">
          <button
            onClick={onBack}
            className="w-9 h-9 flex items-center justify-center rounded-lg border border-outline-variant hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-on-surface-variant" style={{fontSize:20}}>arrow_back</span>
          </button>
          <div>
            <p className="font-label-sm text-on-surface-variant uppercase tracking-wider mb-1">Genre</p>
            <h1 className="font-headline-lg text-headline-lg text-on-surface">{genre}</h1>
          </div>
        </div>

        {/* Series count */}
        <p className="font-body-md text-on-surface-variant mb-lg">{series.length} series</p>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-lg">
          {series.map(s => (
            <div key={s.title} className="group cursor-pointer">
              <div className="relative aspect-[3/4] rounded-lg overflow-hidden mb-3 border border-outline-variant transition-all group-hover:shadow-lg group-hover:-translate-y-1">
                <img className="w-full h-full object-cover" src={s.img} alt={s.title} />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
              <h3 className="font-title-md text-on-surface group-hover:text-secondary transition-colors truncate">{s.title}</h3>
              <p className="font-label-sm text-on-surface-variant">{s.sub}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}
