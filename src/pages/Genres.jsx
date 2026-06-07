import { useState } from 'react'
import { IMAGES as IMGS } from '../data/series'

const ALL_GENRES = [
  { name:"Afrofuturism",      icon:"rocket_launch", count:320 },
  { name:"Mythology",         icon:"auto_awesome",  count:480 },
  { name:"Action",            icon:"bolt",          count:1240 },
  { name:"Fantasy",           icon:"auto_fix_high", count:890 },
  { name:"Drama",             icon:"theater_comedy",count:640 },
  { name:"Romance",           icon:"favorite",      count:520 },
  { name:"Sci-Fi",            icon:"satellite_alt", count:310 },
  { name:"Thriller",          icon:"crisis_alert",  count:275 },
  { name:"Slice of Life",     icon:"home_heart",    count:430 },
  { name:"Historical",        icon:"history_edu",   count:190 },
  { name:"Comedy",            icon:"sentiment_very_satisfied", count:360 },
  { name:"Horror",            icon:"skull",         count:145 },
]

const SERIES_BY_GENRE = {
  "Afrofuturism":  [
    { title:"Neon Oba",          sub:"1.2M reads", img:IMGS.neonOba },
    { title:"Sandstorm Racers",  sub:"640K reads", img:IMGS.sandstorm },
    { title:"Night Shade",       sub:"205K reads", img:IMGS.nightShade },
    { title:"Empire of Salt",    sub:"720K reads", img:IMGS.empireSalt },
    { title:"Spirit of Delta",   sub:"980K reads", img:IMGS.spiritDelta },
    { title:"Market Day",        sub:"850K reads", img:IMGS.marketDay },
  ],
  "Mythology":     [
    { title:"Spirit of Delta",   sub:"980K reads", img:IMGS.spiritDelta },
    { title:"Neon Oba",          sub:"1.2M reads", img:IMGS.neonOba },
    { title:"Empire of Salt",    sub:"720K reads", img:IMGS.empireSalt },
    { title:"Night Shade",       sub:"205K reads", img:IMGS.nightShade },
    { title:"Sandstorm Racers",  sub:"640K reads", img:IMGS.sandstorm },
    { title:"Market Day",        sub:"850K reads", img:IMGS.marketDay },
  ],
  "Action":        [
    { title:"Sandstorm Racers",  sub:"640K reads", img:IMGS.sandstorm },
    { title:"Neon Oba",          sub:"1.2M reads", img:IMGS.neonOba },
    { title:"Night Shade",       sub:"205K reads", img:IMGS.nightShade },
    { title:"Market Day",        sub:"850K reads", img:IMGS.marketDay },
    { title:"Spirit of Delta",   sub:"980K reads", img:IMGS.spiritDelta },
    { title:"Empire of Salt",    sub:"720K reads", img:IMGS.empireSalt },
  ],
  "Fantasy":       [
    { title:"Spirit of Delta",   sub:"980K reads", img:IMGS.spiritDelta },
    { title:"Empire of Salt",    sub:"720K reads", img:IMGS.empireSalt },
    { title:"Neon Oba",          sub:"1.2M reads", img:IMGS.neonOba },
    { title:"Night Shade",       sub:"205K reads", img:IMGS.nightShade },
    { title:"Sandstorm Racers",  sub:"640K reads", img:IMGS.sandstorm },
    { title:"Market Day",        sub:"850K reads", img:IMGS.marketDay },
  ],
  "Drama":         [
    { title:"Market Day",        sub:"850K reads", img:IMGS.marketDay },
    { title:"Empire of Salt",    sub:"720K reads", img:IMGS.empireSalt },
    { title:"Night Shade",       sub:"205K reads", img:IMGS.nightShade },
    { title:"Spirit of Delta",   sub:"980K reads", img:IMGS.spiritDelta },
    { title:"Neon Oba",          sub:"1.2M reads", img:IMGS.neonOba },
    { title:"Sandstorm Racers",  sub:"640K reads", img:IMGS.sandstorm },
  ],
  "Romance":       [
    { title:"Market Day",        sub:"850K reads", img:IMGS.marketDay },
    { title:"Spirit of Delta",   sub:"980K reads", img:IMGS.spiritDelta },
    { title:"Empire of Salt",    sub:"720K reads", img:IMGS.empireSalt },
    { title:"Night Shade",       sub:"205K reads", img:IMGS.nightShade },
    { title:"Neon Oba",          sub:"1.2M reads", img:IMGS.neonOba },
    { title:"Sandstorm Racers",  sub:"640K reads", img:IMGS.sandstorm },
  ],
  "Sci-Fi":        [
    { title:"Sandstorm Racers",  sub:"640K reads", img:IMGS.sandstorm },
    { title:"Neon Oba",          sub:"1.2M reads", img:IMGS.neonOba },
    { title:"Night Shade",       sub:"205K reads", img:IMGS.nightShade },
    { title:"Empire of Salt",    sub:"720K reads", img:IMGS.empireSalt },
    { title:"Spirit of Delta",   sub:"980K reads", img:IMGS.spiritDelta },
    { title:"Market Day",        sub:"850K reads", img:IMGS.marketDay },
  ],
  "Thriller":      [
    { title:"Night Shade",       sub:"205K reads", img:IMGS.nightShade },
    { title:"Empire of Salt",    sub:"720K reads", img:IMGS.empireSalt },
    { title:"Sandstorm Racers",  sub:"640K reads", img:IMGS.sandstorm },
    { title:"Neon Oba",          sub:"1.2M reads", img:IMGS.neonOba },
    { title:"Market Day",        sub:"850K reads", img:IMGS.marketDay },
    { title:"Spirit of Delta",   sub:"980K reads", img:IMGS.spiritDelta },
  ],
  "Slice of Life": [
    { title:"Market Day",        sub:"850K reads", img:IMGS.marketDay },
    { title:"Spirit of Delta",   sub:"980K reads", img:IMGS.spiritDelta },
    { title:"Neon Oba",          sub:"1.2M reads", img:IMGS.neonOba },
    { title:"Night Shade",       sub:"205K reads", img:IMGS.nightShade },
    { title:"Empire of Salt",    sub:"720K reads", img:IMGS.empireSalt },
    { title:"Sandstorm Racers",  sub:"640K reads", img:IMGS.sandstorm },
  ],
  "Historical":    [
    { title:"Empire of Salt",    sub:"720K reads", img:IMGS.empireSalt },
    { title:"Spirit of Delta",   sub:"980K reads", img:IMGS.spiritDelta },
    { title:"Market Day",        sub:"850K reads", img:IMGS.marketDay },
    { title:"Neon Oba",          sub:"1.2M reads", img:IMGS.neonOba },
    { title:"Night Shade",       sub:"205K reads", img:IMGS.nightShade },
    { title:"Sandstorm Racers",  sub:"640K reads", img:IMGS.sandstorm },
  ],
  "Comedy":        [
    { title:"Market Day",        sub:"850K reads", img:IMGS.marketDay },
    { title:"Neon Oba",          sub:"1.2M reads", img:IMGS.neonOba },
    { title:"Spirit of Delta",   sub:"980K reads", img:IMGS.spiritDelta },
    { title:"Sandstorm Racers",  sub:"640K reads", img:IMGS.sandstorm },
    { title:"Night Shade",       sub:"205K reads", img:IMGS.nightShade },
    { title:"Empire of Salt",    sub:"720K reads", img:IMGS.empireSalt },
  ],
  "Horror":        [
    { title:"Night Shade",       sub:"205K reads", img:IMGS.nightShade },
    { title:"Empire of Salt",    sub:"720K reads", img:IMGS.empireSalt },
    { title:"Sandstorm Racers",  sub:"640K reads", img:IMGS.sandstorm },
    { title:"Neon Oba",          sub:"1.2M reads", img:IMGS.neonOba },
    { title:"Market Day",        sub:"850K reads", img:IMGS.marketDay },
    { title:"Spirit of Delta",   sub:"980K reads", img:IMGS.spiritDelta },
  ],
}

export default function Genres() {
  const [selected, setSelected] = useState(null)

  const series = selected ? SERIES_BY_GENRE[selected] || [] : []

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen">
      <div className="max-w-container-max mx-auto px-gutter py-xxl">

        {/* Header */}
        <div className="mb-xl">
          {selected ? (
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSelected(null)}
                className="flex items-center gap-2 text-on-surface-variant hover:text-secondary transition-colors"
              >
                <span className="material-symbols-outlined">arrow_back</span>
              </button>
              <div>
                <p className="font-label-sm text-on-surface-variant mb-1 uppercase tracking-wider">Genre</p>
                <h1 className="font-headline-lg text-headline-lg text-on-surface">{selected}</h1>
              </div>
            </div>
          ) : (
            <div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface mb-2">Genres</h1>
              <p className="font-body-md text-body-md text-on-surface-variant">Browse African stories by genre.</p>
            </div>
          )}
        </div>

        {/* Genre grid */}
        {!selected && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-lg">
            {ALL_GENRES.map(g => (
              <button
                key={g.name}
                onClick={() => setSelected(g.name)}
                className="group flex items-center gap-4 p-lg bg-surface-container-lowest border border-outline-variant rounded-xl hover:border-secondary hover:shadow-md transition-all text-left"
              >
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-secondary/20 transition-colors">
                  <span className="material-symbols-outlined text-secondary text-2xl" style={{fontVariationSettings:"'FILL' 1"}}>{g.icon}</span>
                </div>
                <div>
                  <h3 className="font-title-md text-on-surface group-hover:text-secondary transition-colors">{g.name}</h3>
                  <p className="font-label-sm text-on-surface-variant">{g.count} series</p>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Series grid for selected genre */}
        {selected && (
          <div>
            <p className="font-body-md text-on-surface-variant mb-lg">{series.length} series in {selected}</p>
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
        )}

      </div>
    </div>
  )
}
