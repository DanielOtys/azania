import { useState, useEffect } from 'react'
import { ALL_SERIES } from '../data/seriesData'

const IMGS = {
  neonOba:     "https://lh3.googleusercontent.com/aida-public/AB6AXuBBabgRizYHVi5vpjwWX7B1BhtU4E9J4vEkQBz6fZlC5crj8_uIcCpXa24Jp6vNFCrDHyiJ_hDU3eH1m4GXguV4x3juKwPrhWjBeC4haeT8uhUiY0y6-5EQ9Lg4T_QFyR1bJNpf9VFHadDOqEyO4-ymSBZNrnNlYG54UvytmjDkJy7LUx1WQLZV-5Pif3WWD7AYcj8KUEqOjAnr_nV2460zdLQJTJgO7jhz8Dc9tF3o-xOHvrtLFl5tSJ9KQUQ_mXHHcU8n76LlttE",
  spiritDelta: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8t2VgsNUPpg4xzqv5hE5Nv1FJPF0VNws8Ug4f2G2xFZbXDSL4osu_kIbUkYJowvv66KK8jthxh7aZAAXPqmB2q3RbQgWCS8R0rsS3IRfWV1vVUYF9XOKlR_tAxu9O6ej7wHxB80GWZnVjz82esR4HvgN4ojy43MF2LgiYANuz2ahSHieMBJEascsqM4hSwMRMg4LOldSoPmEzlRQJgJu7fXcY-v9gmq78DgXHW7VXHCO49-mGhWuHWxdglalG-g96iJ26TMdVyDQ",
  marketDay:   "https://lh3.googleusercontent.com/aida-public/AB6AXuBBShcKyfoXOoNFbQ2KdXUOI7o7s522mJTDUOyNMHPRjfTfFsRv5KRP7A7j3jkI51pEdza7ufwNMJnUgTKv3ZvfI2h7FNb2ljX6S0qa3sSsXW3EVJVrfoBMO9W0BKwpRO7ETZrsMo2oA4ZyFp132o9HDuGtMqTyf2V0OO6BdHdckVit0RRmJhPnmTubK3S9IFlDktGfC9n7rbCM7b4G2L4oaZ-FQbG6PPkbMMKPN4G66-rRvDgDq42W69tXJiUU-e0vK9OXwAunb_I",
  empireSalt:  "https://lh3.googleusercontent.com/aida-public/AB6AXuClg9a47XQXbIWqWFpRodIqKuKRkpFN-F7kGtx7HFFJ8hCZlW3pVuY4glm0h2CjZgwyoUyLCCohRFppiOpPHgvVbeT_79EPmW-nXIXqhVEDU5iDEC5uZB30-WvN7_WilFHFP1f1jHFRiOHlhoVBbbVS_GMx4FfHR9uyChK7KmOU8T4giSbxF_5ERkJMu0-g5kC179hcZLHgt2DB4z7gcY0dV80lY0pgFc5vQf8eqelGVkYVVhe0X-ESOX_3jUVlZb7r9FiP83IOmvM",
  sandstorm:   "https://lh3.googleusercontent.com/aida-public/AB6AXuD8ks5tnfjC7ihLAhNLhgeX6s_6gvJvWofO8UEC36DmoGVlEQ6UiDIS7iKZpUDpdhcw2hBGZ6L9zsRoENH1G3-DqgYOYnx3X5YOpLPuO1ioC05TvLKPU3g_9xPzmh71RHgLRnzzGbfMeR05URTq54UkwOY6rkkg-KpOI6oySNCvcEL6BAZUqtjg4gF4dympJgA922tc7G-T9r1nRbBj9p1dq7NFypdBn8f3DeG5jeFkn0rJnMvFFNrEmwpezuOzw7ftDlhFU1DhbBE",
  nightShade:  "https://lh3.googleusercontent.com/aida-public/AB6AXuDGBhPiepd69ZdPDm0YAo12VB874Bu-7idSaNFHYHeBHzZvZjKN_ex_7o3xHqyxk5q-PCnpbYE6fHCF71GFo-MisTMyvn2pcGgqhZbYQjcbY7xn8j-Qc-UOxetzYcL_E_jzajqhZYrno4DguKf3BoyjSQGzvLh50Ou7jsFxEMi0w8o5ZcJovv_3IeVuGQJF_krzY6yymkQEDSzcoQGWzy3yTOF_nqYk9f-s694aOCCNiOTPr6Hryim9QhLENNOCVO7UvxS-cchtX24",
  heroScene:   "https://lh3.googleusercontent.com/aida-public/AB6AXuD9o--t0zMl2o5IrccO8V-Fr5nJN__jqeQrvRtHGYuUZcEDwm8iktytzy_wrWvdHWQ_NRIEbMgE4RP_9OzuXiXXgfgcUYpA3ArjNYjJ9jNQghEvEvIcrbEi3IQyElKQaa28Ba1R-JM-OnjqKRfJzkmn8KwyqV2Bdkl7tMf3ByodmpM5gf_CeEZEWCKsZ6s-6UEVrHsFEXpmcbmmolXAROOT4Xl2k1chCHviBvOSX0X7iVDU4e9EaOR5zpD9E4bnHfTLUKZS0Nxl218R",
  featured:    "https://lh3.googleusercontent.com/aida-public/AB6AXuDATf_BbOF-uugdqkj15lOnWmLfKt3adt4NrVTlDZ0PPUndF4g-b3wa9NXY9mJSCGeo3ICqyRrRUDRiwl7LHhE96ZyGTq3att2Kql1x5vUler_ES2CofwIJefvUXFtwBGj0AyAC_3ktf-49vgFjg1O4wbEZZUyDPzvfiVLGN0zhTZC6bNzJY82H4HpBjDe3bD8WgV7_Eh9A9K48H0z8VH_dgpWjb670NhF9lsnZd7Bb7v_3HWliSQQ_GqiSLjk9eXbCi28Yw9XLMkJ8",
  bento2:      "https://lh3.googleusercontent.com/aida-public/AB6AXuAdbnL67R5bn1WcCYCT_iJqXhRCB0rf0gF2romRo5kImk10Li_2wdvHdMbPOSmFSmRdlpmBv_zxuWeC-at9FUANMVKYtWvHqVFxS3xsuuoMJ-IefNRWbLhzaG30TCNlrAVfkZpZdVasOB2yeYoSiwOLkg9tmKL-_zBaNxA0P4hYWTlKkdWtSOwdmIgEtW049huIXYCJJavUg4sSQ9kZCAHIcYUNv6xga7duxTTbAvCpGbwhVjb_6ZxrTVkhWtTtbyMEUsqtVvyhqD7h",
  bento3:      "https://lh3.googleusercontent.com/aida-public/AB6AXuDE2IBBxkUbxr4VpdXxe6K0ou6QAYGKWQvSWWVAXJNPCvsvM9ro6Rc-w8DsAdcAt0HPXxz-8ddGc983l8VeCcM1Mn6hGqt9Y6Ela7w0eUKRFu09QqGJEIYIwjk1kc1f7Sc2sucjB2EfAMWegNsZKL4qR18BhBoz2XOPnZ8eqoqRO8tJCNGBZPrpsVqkmZ6JinIROsK4JbAG5NhiU-uKSZO71gcOuOV_psaLQDSW-jpqhuo3zfkCByXckvdJmeIHqMufrlJqytRri8H8",
  bento4:      "https://lh3.googleusercontent.com/aida-public/AB6AXuBCCzMKvYfJG_0Bq5s6VvCQUG1Lq0Bdd6hCSDzn6XpFyt12bkFbhxGqVFKwGN7s_SlbPE6v787rdlt3tv-HegKWDrTHcQ-vGpr9eYRaRr9O_3QZHURrZ7hzpOEhsEga0r6wazle8QOFygEk9zPUqW9ywijG9FpqNyuYAPHM6UHIfq8W2kEDLk-4J7eENOvPLPRcT0mkqEGd4-Buf-m_BEA-N0O5SK2lXxd27fRxysNM_Ac9raEaikvffX-ZvC4fKgO4vvrUoCxtjvc4",
  genre1:      "https://lh3.googleusercontent.com/aida-public/AB6AXuC99WnSYCTIhPNspNll9onnJrLVtns3Fx0-q8NwRfv7V-J-VoRBhmBoXupCliKjF_wYZJH1Dvfky5bi4QcjsarAfMmWS92cXF7xQx0FZoaWz2uBV0kwtdc2ua5OSHLwRJ72Hyu2yKo1lBYwRmC-5onY77JjbhF8uSlSxwhCkg0EigB5hKpxCc3akDfpVuwXIY1bZ9N8w7wm2xquLtvpI5SJjBm-k47Wf7LDgPWybd4gonpskgnWE721thDcdfHhWn84jU4PbGgQOcNz",
  genre2:      "https://lh3.googleusercontent.com/aida-public/AB6AXuDT4RaRiOr9cNGv4msrpljVXxFr4gSDZfi6EwIXBEYqnL4Tq7uCSB2zGji9p6qUCltHdPc0w3MIaEnvEK4ldZcJsef0Ys86o7P-KE4vQqj9rffgBn5t7uQM0_XIxMLmtEiKiaYrW9Tr3Hz8HrIoEAd6AhyIaHNJqEq8jBmGNPfFgmOCaMiS-41ouLeySFcszW5U6iuQIsj6Mn1EGSZEqaMNrqgpLrHH81xrY8zRWsL2rQvHERKbzsJX5zCAyTh9EAAiI2yDMLWokuJ4",
  genre3:      "https://lh3.googleusercontent.com/aida-public/AB6AXuALQM0wPbPLqX_XHWWn1huVXv9QKUNUeWuSeTKk-x_X4ZbCLdcxPE5Craf2sdB4_pZM1tEd7m987xy_-81Zp3NKaVTuiv_W-4NIUWos5jq1h0d6XVkZDOBCbaQZH6H5BwLClDJ8lIPj23vRbAxrZTqPKw1dze5jWYw3NoYmP4zv_oJPObVYIoc0Jux_3Y5ptpsX3uI34-S88_UNGVotimo5kF2Rs8FKCOcbmv3zCe09jgmre_viMSZQ_SgwIrbrmhl-5umFXbBQw6x4",
}

const DAILY = [
  { title:"Neon Oba",              genre:"Action · Afrofuturism",  img:IMGS.neonOba,     progress:75 },
  { title:"Spirit of the Delta",   genre:"Fantasy · Drama",        img:IMGS.spiritDelta, progress:40 },
  { title:"Market Day Chronicles", genre:"Comedy · Slice of Life", img:IMGS.marketDay,   progress:100 },
  { title:"Empire of Salt",        genre:"Drama · Historical",     img:IMGS.empireSalt,  progress:0 },
  { title:"Sandstorm Racers",      genre:"Action · Sci-Fi",        img:IMGS.sandstorm,   progress:0 },
  { title:"Night Shade",           genre:"Mystery · Thriller",     img:IMGS.nightShade,  progress:0 },
]


const PANELS = [
  {
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBabgRizYHVi5vpjwWX7B1BhtU4E9J4vEkQBz6fZlC5crj8_uIcCpXa24Jp6vNFCrDHyiJ_hDU3eH1m4GXguV4x3juKwPrhWjBeC4haeT8uhUiY0y6-5EQ9Lg4T_QFyR1bJNpf9VFHadDOqEyO4-ymSBZNrnNlYG54UvytmjDkJy7LUx1WQLZV-5Pif3WWD7AYcj8KUEqOjAnr_nV2460zdLQJTJgO7jhz8Dc9tF3o-xOHvrtLFl5tSJ9KQUQ_mXHHcU8n76LlttE",
    caption: "Amara faces the god of iron in the server district"
  },
  {
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC8t2VgsNUPpg4xzqv5hE5Nv1FJPF0VNws8Ug4f2G2xFZbXDSL4osu_kIbUkYJowvv66KK8jthxh7aZAAXPqmB2q3RbQgWCS8R0rsS3IRfWV1vVUYF9XOKlR_tAxu9O6ej7wHxB80GWZnVjz82esR4HvgN4ojy43MF2LgiYANuz2ahSHieMBJEascsqM4hSwMRMg4LOldSoPmEzlRQJgJu7fXcY-v9gmq78DgXHW7VXHCO49-mGhWuHWxdglalG-g96iJ26TMdVyDQ",
    caption: "The digital forest — where ancient spirits hide in data"
  },
  {
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBShcKyfoXOoNFbQ2KdXUOI7o7s522mJTDUOyNMHPRjfTfFsRv5KRP7A7j3jkI51pEdza7ufwNMJnUgTKv3ZvfI2h7FNb2ljX6S0qa3sSsXW3EVJVrfoBMO9W0BKwpRO7ETZrsMo2oA4ZyFp132o9HDuGtMqTyf2V0OO6BdHdckVit0RRmJhPnmTubK3S9IFlDktGfC9n7rbCM7b4G2L4oaZ-FQbG6PPkbMMKPN4G66-rRvDgDq42W69tXJiUU-e0vK9OXwAunb_I",
    caption: "A confrontation in the neon-lit market of New Ife"
  },
  {
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuClg9a47XQXbIWqWFpRodIqKuKRkpFN-F7kGtx7HFFJ8hCZlW3pVuY4glm0h2CjZgwyoUyLCCohRFppiOpPHgvVbeT_79EPmW-nXIXqhVEDU5iDEC5uZB30-WvN7_WilFHFP1f1jHFRiOHlhoVBbbVS_GMx4FfHR9uyChK7KmOU8T4giSbxF_5ERkJMu0-g5kC179hcZLHgt2DB4z7gcY0dV80lY0pgFc5vQf8eqelGVkYVVhe0X-ESOX_3jUVlZb7r9FiP83IOmvM",
    caption: "The syndicate closes in — betrayal in the upper towers"
  },
  {
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8ks5tnfjC7ihLAhNLhgeX6s_6gvJvWofO8UEC36DmoGVlEQ6UiDIS7iKZpUDpdhcw2hBGZ6L9zsRoENH1G3-DqgYOYnx3X5YOpLPuO1ioC05TvLKPU3g_9xPzmh71RHgLRnzzGbfMeR05URTq54UkwOY6rkkg-KpOI6oySNCvcEL6BAZUqtjg4gF4dympJgA922tc7G-T9r1nRbBj9p1dq7NFypdBn8f3DeG5jeFkn0rJnMvFFNrEmwpezuOzw7ftDlhFU1DhbBE",
    caption: "The final chase — across the floating highways of Lagos"
  },
]

function Hero({ onSeriesClick }) {
  const [current, setCurrent] = useState(0)
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimating(true)
      setTimeout(() => {
        setCurrent(c => (c + 1) % PANELS.length)
        setAnimating(false)
      }, 600)
    }, 4000)
    return () => clearInterval(timer)
  }, [])

  const goTo = (i) => {
    if (i === current) return
    setAnimating(true)
    setTimeout(() => { setCurrent(i); setAnimating(false) }, 600)
  }

  return (
    <section className="relative w-full h-[700px] overflow-hidden bg-black">

      {/* Sliding panels */}
      {PANELS.map((panel, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-all duration-700"
          style={{
            opacity: i === current ? (animating ? 0 : 1) : 0,
            transform: i === current
              ? `scale(${animating ? 1.04 : 1.0})`
              : 'scale(1.08)',
            transition: 'opacity 0.7s ease, transform 0.7s ease',
            zIndex: i === current ? 1 : 0,
          }}
        >
          <img
            src={panel.img}
            alt={panel.caption}
            className="w-full h-full object-cover"
            style={{ filter: 'brightness(0.55)' }}
          />
        </div>
      ))}

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-10" style={{background:'linear-gradient(to top, rgba(249,249,249,1) 0%, rgba(249,249,249,0.15) 45%, transparent 100%)'}} />
      <div className="absolute inset-0 z-10" style={{background:'linear-gradient(to right, rgba(249,249,249,0.85) 0%, transparent 55%)'}} />

      {/* Panel caption — top right */}
      <div className="absolute top-6 right-8 z-20 text-right">
        <div
          className="bg-black/40 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/10"
          style={{ opacity: animating ? 0 : 1, transition: 'opacity 0.5s ease' }}
        >
          <p className="text-white/70 text-xs font-body-md italic">"{PANELS[current].caption}"</p>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-container-max mx-auto px-gutter h-full flex flex-col justify-end pb-xl">
        <div className="max-w-2xl">
          <div className="flex gap-2 mb-4">
            <span className="bg-secondary text-white px-3 py-1 rounded-lg text-label-sm font-bold uppercase tracking-wider">#1 Trending</span>
            <span className="bg-white/20 backdrop-blur-sm text-white border border-white/30 px-3 py-1 rounded-lg text-label-sm font-semibold uppercase tracking-wider">Afrofuturism</span>
          </div>

          <h1 className="font-display-lg text-on-surface mb-4" style={{fontSize:'clamp(36px,5vw,56px)', lineHeight:1.1, letterSpacing:'-0.02em', fontWeight:700}}>
            Neon Oba:<br/>
            <span className="text-secondary italic">Circuit of the Gods</span>
          </h1>

          <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 max-w-lg line-clamp-2">
            When the old Yoruba gods wake inside Lagos's digital infrastructure, one cyber-weaver must choose between legacy and survival.
          </p>

          <div className="flex gap-4 items-center flex-wrap">
            <button onClick={() => onSeriesClick(ALL_SERIES[0])} className="bg-primary text-on-primary font-title-md px-10 py-3.5 rounded-lg flex items-center gap-2 hover:bg-secondary transition-colors active:opacity-80">
              Read Now <span className="material-symbols-outlined">play_arrow</span>
            </button>
            <button className="bg-white/10 backdrop-blur-sm border border-white/30 text-on-surface font-title-md px-10 py-3.5 rounded-lg hover:bg-white/20 transition-colors">
              Add to Library
            </button>
          </div>

          {/* Slide dots */}
          <div className="flex gap-2 mt-8">
            {PANELS.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className="transition-all duration-300 rounded-full"
                style={{
                  width: i === current ? 24 : 8,
                  height: 8,
                  background: i === current ? '#c04a31' : 'rgba(0,0,0,0.25)',
                }}
              />
            ))}
          </div>
        </div>
      </div>

    </section>
  )
}

const GENRE_ROWS = [
  {
    genre: "Afrofuturism",
    series: [
      { title:"Neon Oba",            sub:"1.2M reads", img:IMGS.neonOba },
      { title:"Sandstorm Racers",    sub:"640K reads", img:IMGS.sandstorm },
      { title:"Night Shade",         sub:"205K reads", img:IMGS.nightShade },
      { title:"Empire of Salt",      sub:"720K reads", img:IMGS.empireSalt },
      { title:"Spirit of the Delta", sub:"980K reads", img:IMGS.spiritDelta },
      { title:"Market Day",          sub:"850K reads", img:IMGS.marketDay },
    ]
  },
  {
    genre: "Mythology & Fantasy",
    series: [
      { title:"Spirit of the Delta", sub:"980K reads", img:IMGS.spiritDelta },
      { title:"Neon Oba",            sub:"1.2M reads", img:IMGS.neonOba },
      { title:"Empire of Salt",      sub:"720K reads", img:IMGS.empireSalt },
      { title:"Night Shade",         sub:"205K reads", img:IMGS.nightShade },
      { title:"Sandstorm Racers",    sub:"640K reads", img:IMGS.sandstorm },
      { title:"Market Day",          sub:"850K reads", img:IMGS.marketDay },
    ]
  },
  {
    genre: "Action & Adventure",
    series: [
      { title:"Sandstorm Racers",    sub:"640K reads", img:IMGS.sandstorm },
      { title:"Night Shade",         sub:"205K reads", img:IMGS.nightShade },
      { title:"Neon Oba",            sub:"1.2M reads", img:IMGS.neonOba },
      { title:"Market Day",          sub:"850K reads", img:IMGS.marketDay },
      { title:"Spirit of the Delta", sub:"980K reads", img:IMGS.spiritDelta },
      { title:"Empire of Salt",      sub:"720K reads", img:IMGS.empireSalt },
    ]
  },
  {
    genre: "Drama & Slice of Life",
    series: [
      { title:"Market Day Chronicles", sub:"850K reads", img:IMGS.marketDay },
      { title:"Empire of Salt",        sub:"720K reads", img:IMGS.empireSalt },
      { title:"Spirit of the Delta",   sub:"980K reads", img:IMGS.spiritDelta },
      { title:"Night Shade",           sub:"205K reads", img:IMGS.nightShade },
      { title:"Sandstorm Racers",      sub:"640K reads", img:IMGS.sandstorm },
      { title:"Neon Oba",              sub:"1.2M reads", img:IMGS.neonOba },
    ]
  },
]

export default function Home({ selectedGenre, onSeriesClick }) {
  const [activeDay, setActiveDay] = useState("MON")

  return (
    <div className="bg-background text-on-background font-body-md">

      {/* HERO */}
      <Hero onSeriesClick={onSeriesClick} />

      {/* GENRE ROWS */}
      {selectedGenre && <div className="max-w-container-max mx-auto px-gutter pt-xxl"><div className="flex items-center gap-3 mb-lg"><span className="font-headline-lg text-headline-lg text-on-surface">{selectedGenre}</span></div></div>}
      <section className="py-xxl max-w-container-max mx-auto px-gutter space-y-12">
        {GENRE_ROWS.map(row => (
          <div key={row.genre}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-headline-lg text-headline-lg text-on-surface">{row.genre}</h2>
              <a className="text-secondary font-bold text-body-md hover:underline flex items-center gap-1" href="#">
                See all <span className="material-symbols-outlined" style={{fontSize:16}}>arrow_forward</span>
              </a>
            </div>
            <div className="flex gap-lg overflow-x-auto hide-scrollbar pb-2">
              {row.series.map(s => (
                <div key={s.title} className="flex-none w-[180px] group cursor-pointer" onClick={() => onSeriesClick(ALL_SERIES.find(x => x.title === s.title) || ALL_SERIES[0])}>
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
        ))}
      </section>

      {/* TRENDING ORIGINALS BENTO */}
      <section className="py-xxl bg-surface-container-low">
        <div className="max-w-container-max mx-auto px-gutter">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-xl">Trending Originals</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-lg h-[700px] md:h-[600px]">
            {/* Featured */}
            <div className="md:col-span-2 md:row-span-2 relative rounded-xl overflow-hidden group border border-outline-variant bg-surface-container-lowest shadow-sm">
              <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src={IMGS.featured} alt="Neon Oba" />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/80 via-transparent to-transparent" />
              <div className="absolute bottom-0 p-lg">
                <div className="flex items-center gap-2 mb-3">
                  <span className="bg-secondary text-white text-label-sm px-2 py-0.5 rounded">AZANIA ORIGINAL</span>
                  <span className="text-white/80 font-label-sm">4.9M Views</span>
                </div>
                <h3 className="font-display-lg text-[32px] text-white mb-2 leading-tight">Neon Oba</h3>
                <p className="font-body-md text-white/90 line-clamp-2 mb-4">When the old gods wake in a city that's forgotten them, one warrior must choose between legacy and survival.</p>
                <button onClick={() => onSeriesClick(ALL_SERIES[0])} className="bg-white text-primary font-bold text-label-sm px-6 py-2 rounded-lg hover:bg-secondary hover:text-white transition-colors">Start Reading</button>
              </div>
            </div>
            {/* Top right */}
            <div className="md:col-span-2 relative rounded-xl overflow-hidden group border border-outline-variant bg-surface-container-lowest">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={IMGS.bento2} alt="Spirit of the Delta" />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/70 to-transparent" />
              <div className="absolute bottom-0 p-md">
                <h3 className="font-headline-lg text-white mb-1">Spirit of the Delta</h3>
                <p className="font-label-sm text-white/80">Epic Fantasy · Adventure</p>
              </div>
            </div>
            {/* Bottom right 1 */}
            <div className="relative rounded-xl overflow-hidden group border border-outline-variant bg-surface-container-lowest">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={IMGS.bento3} alt="Empire of Salt" />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/70 to-transparent" />
              <div className="absolute bottom-0 p-4">
                <h4 className="font-title-md text-white">Empire of Salt</h4>
              </div>
            </div>
            {/* Bottom right 2 */}
            <div className="relative rounded-xl overflow-hidden group border border-outline-variant bg-surface-container-lowest">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src={IMGS.bento4} alt="Sandstorm Racers" />
              <div className="absolute inset-0 bg-gradient-to-t from-on-surface/70 to-transparent" />
              <div className="absolute bottom-0 p-4">
                <h4 className="font-title-md text-white">Sandstorm Racers</h4>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR GENRES */}
      <section className="py-xxl max-w-container-max mx-auto px-gutter">
        <div className="flex items-center justify-between mb-xl">
          <h2 className="font-headline-lg text-headline-lg text-on-surface">Popular Genres</h2>
          <a className="text-secondary font-bold text-body-md hover:underline flex items-center gap-1" href="#">
            Explore All <span className="material-symbols-outlined" style={{fontSize:18}}>arrow_forward</span>
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          {[
            { name:"Afrofuturism", count:"320",   icon:"rocket_launch", img:IMGS.genre1 },
            { name:"Mythology",    count:"480",   icon:"auto_awesome",  img:IMGS.genre2 },
            { name:"Action",       count:"1,240", icon:"bolt",          img:IMGS.genre3 },
          ].map(g => (
            <div key={g.name} className="relative h-64 rounded-xl overflow-hidden group cursor-pointer border border-outline-variant bg-surface transition-all hover:border-secondary hover:shadow-md" onClick={() => onSeriesClick(ALL_SERIES[0])}>
              <div className="absolute inset-0 z-0">
                <img className="w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-700" src={g.img} alt={g.name} />
              </div>
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-center p-lg">
                <span className="material-symbols-outlined text-secondary text-5xl mb-4" style={{fontVariationSettings:"'FILL' 1"}}>{g.icon}</span>
                <h3 className="font-display-lg text-[28px] text-on-surface">{g.name}</h3>
                <p className="text-on-surface-variant font-label-sm mt-2 font-bold">{g.count} Series</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-surface-container-lowest w-full py-xxl border-t border-outline-variant">
        <div className="flex flex-col md:flex-row justify-between items-center gap-md px-gutter max-w-container-max mx-auto">
          <div className="flex flex-col items-center md:items-start">
            <a className="font-display-lg text-title-md font-bold text-primary mb-2" href="#">AZANIA</a>
            <p className="font-body-md text-body-md text-on-surface-variant">© 2026 Azania Animation Studios. Celebrating African Stories.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {["About","Terms","Privacy","Creator Program","Help Center","Contact"].map(l => (
              <a key={l} className="font-body-md text-body-md text-on-surface-variant hover:text-secondary underline transition-all" href="#">{l}</a>
            ))}
          </div>
          <div className="flex gap-4">
            {["share","language"].map(icon => (
              <a key={icon} className="w-9 h-9 flex items-center justify-center bg-surface-container-low rounded-lg hover:bg-secondary hover:text-white transition-all text-on-surface-variant" href="#">
                <span className="material-symbols-outlined" style={{fontSize:20}}>{icon}</span>
              </a>
            ))}
          </div>
        </div>
      </footer>

      {/* FAB */}
      <button className="fixed bottom-8 right-8 w-14 h-14 bg-primary text-on-primary rounded-xl shadow-xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center z-[60]">
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>

    </div>
  )
}
