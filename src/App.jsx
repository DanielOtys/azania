import { useState, useEffect } from 'react'
import SeriesDetail from './pages/SeriesDetail'
import Library from './pages/Library'
import Reader from './pages/Reader'
import { ALL_SERIES } from './data/seriesData'
import Home from './pages/Home'
import GenrePage from './pages/GenrePage'
import { IMAGES } from './data/series'

const ALL_GENRES = [
  { name:"Afrofuturism",  books:["Neon Oba","Sandstorm Racers","Night Shade"] },
  { name:"Mythology",     books:["Spirit of the Delta","Empire of Salt","Market Day"] },
  { name:"Action",        books:["Sandstorm Racers","Neon Oba","Night Shade"] },
  { name:"Fantasy",       books:["Spirit of the Delta","Neon Oba","Market Day"] },
  { name:"Drama",         books:["Market Day Chronicles","Empire of Salt","Night Shade"] },
  { name:"Romance",       books:["Market Day Chronicles","Spirit of the Delta","Empire of Salt"] },
  { name:"Sci-Fi",        books:["Sandstorm Racers","Neon Oba","Night Shade"] },
  { name:"Thriller",      books:["Night Shade","Empire of Salt","Sandstorm Racers"] },
  { name:"Slice of Life", books:["Market Day Chronicles","Spirit of the Delta","Neon Oba"] },
  { name:"Historical",    books:["Empire of Salt","Spirit of the Delta","Market Day"] },
  { name:"Comedy",        books:["Market Day Chronicles","Neon Oba","Spirit of the Delta"] },
  { name:"Horror",        books:["Night Shade","Empire of Salt","Sandstorm Racers"] },
  { name:"Cyberpunk",     books:["Neon Oba","Sandstorm Racers","Night Shade"] },
  { name:"Diaspora",      books:["Market Day Chronicles","Spirit of the Delta","Empire of Salt"] },
  { name:"Supernatural",  books:["Night Shade","Spirit of the Delta","Neon Oba"] },
  { name:"Sports",        books:["Sandstorm Racers","Market Day Chronicles","Empire of Salt"] },
  { name:"Adventure",     books:["Sandstorm Racers","Spirit of the Delta","Neon Oba"] },
  { name:"Crime",         books:["Night Shade","Empire of Salt","Sandstorm Racers"] },
  { name:"Political",     books:["Empire of Salt","Night Shade","Market Day Chronicles"] },
  { name:"War",           books:["Empire of Salt","Sandstorm Racers","Neon Oba"] },
  { name:"Children",      books:["Market Day Chronicles","Spirit of the Delta","Neon Oba"] },
  { name:"Biography",     books:["Empire of Salt","Market Day Chronicles","Spirit of the Delta"] },
  { name:"Anthology",     books:["Night Shade","Neon Oba","Spirit of the Delta"] },
  { name:"Psychological", books:["Night Shade","Empire of Salt","Neon Oba"] },
]

const BOOK_IMGS = {
  "Neon Oba":              IMAGES.neonOba,
  "Sandstorm Racers":      IMAGES.sandstorm,
  "Night Shade":           IMAGES.nightShade,
  "Spirit of the Delta":   IMAGES.spiritDelta,
  "Empire of Salt":        IMAGES.empireSalt,
  "Market Day Chronicles": IMAGES.marketDay,
  "Market Day":            IMAGES.marketDay,
  "Spirit of Delta":       IMAGES.spiritDelta,
}

function GenreModal({ onSelect }) {
  return (
    <div
      className="absolute top-full left-0 z-50 bg-white shadow-xl border border-outline-variant mt-1 ml-6"
      style={{ width: 520 }}
      onMouseLeave={() => onSelect(null, true)}
    >
      <div className="p-lg">
        <div className="grid grid-cols-3 gap-x-8 gap-y-3">
          {ALL_GENRES.map(g => (
            <button
              key={g.name}
              onClick={() => onSelect(g.name, false)}
              className="text-left text-on-surface-variant hover:text-secondary font-body-md text-body-md py-1 transition-colors hover:underline"
            >
              {g.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function Nav({ page, setPage, selectedGenre, setSelectedGenre }) {
  const [scrolled, setScrolled] = useState(false)
  const [genreOpen, setGenreOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleGenreInteract = (genre, isLeave) => {
    if (isLeave) {
      setGenreOpen(false)
    } else if (genre) {
      setSelectedGenre(genre)
      setPage('genre')
      setGenreOpen(false)
    }
  }

  return (
    <header
      className={`bg-surface w-full sticky top-0 z-50 border-b border-outline-variant transition-all duration-300 ${scrolled ? 'shadow-sm' : ''}`}
      style={{ position: 'relative' }}
    >
      <div className="flex justify-between items-center h-16 px-gutter max-w-container-max mx-auto">
        <div className="flex items-center gap-8">
          <button
            onClick={() => { setPage('home'); setSelectedGenre(null); setGenreOpen(false) }}
            className="font-display-lg text-headline-lg font-bold text-primary tracking-tight"
          >
            AZANIA
          </button>
          <nav className="hidden md:flex gap-6 items-center font-body-md text-body-md font-medium">
            <button
              onClick={() => { setPage('home'); setSelectedGenre(null); setGenreOpen(false) }}
              className={`transition-colors ${page === 'home' && !selectedGenre ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-secondary'}`}
            >
              Explore
            </button>

            <button
              onMouseEnter={() => setGenreOpen(true)}
              onClick={() => setGenreOpen(o => !o)}
              className={`flex items-center gap-1 transition-colors ${genreOpen || selectedGenre ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-secondary'}`}
            >
              Genres
              <span className="material-symbols-outlined" style={{ fontSize: 16, transform: genreOpen ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform .2s' }}>
                expand_more
              </span>
            </button>

            <button className="text-on-surface-variant hover:text-secondary transition-colors">Creators</button>
            <button onClick={() => setPage('library')} className={`transition-colors ${page === 'library' ? 'text-primary font-bold border-b-2 border-primary pb-1' : 'text-on-surface-variant hover:text-secondary'}`}>My Library</button>
          </nav>
        </div>
        <div className="hidden lg:flex items-center bg-surface-container-low rounded-full px-4 py-1.5 border border-outline-variant">
          <span className="material-symbols-outlined text-on-surface-variant text-xl mr-2">search</span>
          <input
            className="bg-transparent border-none focus:ring-0 text-body-md w-40 text-on-surface placeholder:text-on-surface-variant/60 outline-none"
            placeholder="Search stories…"
          />
        </div>
      </div>

      {genreOpen && <GenreModal onSelect={handleGenreInteract} />}
    </header>
  )
}

export default function App() {
  const [page, setPage] = useState('home')
  const [selectedGenre, setSelectedGenre] = useState(null)
  const [seriesOpen, setSeriesOpen] = useState(false)
  const [activeSeries, setActiveSeries] = useState(null)
  const [readerOpen, setReaderOpen] = useState(false)

  return (
    <div className="bg-background text-on-background font-body-md">
      <Nav page={page} setPage={setPage} selectedGenre={selectedGenre} setSelectedGenre={setSelectedGenre} />
      {readerOpen && activeSeries
        ? <Reader series={activeSeries} onBack={() => setReaderOpen(false)} />
        : seriesOpen && activeSeries
        ? <SeriesDetail series={activeSeries} onBack={() => { setSeriesOpen(false); setActiveSeries(null) }} onReadClick={() => setReaderOpen(true)} />
        : page === 'genre' && selectedGenre
          ? <GenrePage genre={selectedGenre} onBack={() => { setPage('home'); setSelectedGenre(null) }} />
          : page === 'library'
            ? <Library onSeriesClick={(s) => { setActiveSeries(s); setSeriesOpen(true) }} />
            : <Home selectedGenre={selectedGenre} onSeriesClick={(s) => { setActiveSeries(s || ALL_SERIES[0]); setSeriesOpen(true) }} />
      }
    </div>
  )
}
