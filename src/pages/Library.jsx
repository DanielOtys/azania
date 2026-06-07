import { useState } from 'react'
import { ALL_SERIES } from '../data/seriesData'

const CONTINUE_READING = [
  { title:"Neon Oba",             genre:"Action",  ep:12, total:47, progress:75, img: ALL_SERIES[0].img },
  { title:"Spirit of the Delta",  genre:"Fantasy", ep:5,  total:38, progress:15, img: ALL_SERIES[1].img },
  { title:"Empire of Salt",       genre:"Drama",   ep:14, total:29, progress:50, img: ALL_SERIES[3].img },
]

const SUBSCRIBED = [
  { title:"Neon Oba",              sub:"Afrofuturism · 2h ago",  unread:3, img: ALL_SERIES[0].img },
  { title:"Spirit of the Delta",   sub:"Fantasy · Yesterday",    unread:0, img: ALL_SERIES[1].img },
  { title:"Market Day Chronicles", sub:"Comedy · 4h ago",        unread:1, img: ALL_SERIES[2].img },
  { title:"Empire of Salt",        sub:"Drama · 2 days ago",     unread:0, img: ALL_SERIES[3].img },
  { title:"Sandstorm Racers",      sub:"Action · 1h ago",        unread:5, img: ALL_SERIES[4].img },
]

const TABS = ["Subscribed","Bookmarks","Completed","Downloads"]

export default function Library({ onSeriesClick }) {
  const [activeTab, setActiveTab] = useState("Subscribed")

  return (
    <main className="flex-grow w-full max-w-container-max mx-auto px-gutter py-xl">

      {/* Welcome */}
      <section className="mb-xl">
        <h1 className="font-display-lg text-display-lg mb-2 text-primary">My Library</h1>
        <p className="text-on-surface-variant font-body-lg text-body-lg">Manage your subscriptions and pick up where you left off.</p>
      </section>

      {/* Continue Reading */}
      <section className="mb-xl">
        <div className="flex items-center justify-between mb-lg">
          <h2 className="font-headline-lg text-headline-lg flex items-center gap-2 text-primary">
            <span className="material-symbols-outlined text-secondary" style={{fontVariationSettings:"'FILL' 1"}}>play_circle</span>
            Continue Reading
          </h2>
          <button className="text-secondary font-medium text-body-md hover:underline">View History</button>
        </div>

        <div className="flex gap-gutter overflow-x-auto pb-md snap-x" style={{msOverflowStyle:'none',scrollbarWidth:'none'}}>
          {CONTINUE_READING.map(s => (
            <div key={s.title} className="min-w-[300px] md:min-w-[420px] snap-start group relative rounded-lg overflow-hidden flex-shrink-0" style={{background:'#fff',border:'1px solid #e2e2e2',transition:'all 0.3s ease'}}>
              <div className="flex h-44">
                <div className="w-1/3 h-full overflow-hidden">
                  <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" src={s.img} alt={s.title} />
                </div>
                <div className="w-2/3 p-lg flex flex-col justify-between bg-surface-container-lowest">
                  <div>
                    <span className="bg-surface-container-high text-on-surface-variant text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider mb-2 inline-block">{s.genre}</span>
                    <h3 className="font-title-md text-title-md truncate text-primary">{s.title}</h3>
                    <p className="text-on-surface-variant text-label-sm font-label-sm">Ep {s.ep} of {s.total}</p>
                  </div>
                  <div className="w-full">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-[10px] font-bold text-secondary uppercase tracking-tight">{s.progress}% Complete</span>
                    </div>
                    <div className="h-1 bg-surface-container-high rounded-full overflow-hidden">
                      <div className="h-full bg-secondary" style={{width:`${s.progress}%`}} />
                    </div>
                    <button
                      onClick={() => onSeriesClick(ALL_SERIES.find(x => x.title === s.title) || ALL_SERIES[0])}
                      className="mt-4 w-full bg-primary text-on-primary py-2 rounded-lg font-medium text-body-md flex items-center justify-center gap-2 hover:bg-primary/90 transition-all"
                    >
                      <span className="material-symbols-outlined" style={{fontSize:18}}>play_arrow</span>
                      Resume
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tabs & Grid */}
      <section className="mb-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-outline-variant mb-lg gap-4">
          <div className="flex gap-8 overflow-x-auto" style={{msOverflowStyle:'none',scrollbarWidth:'none'}}>
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-3 whitespace-nowrap font-medium transition-colors ${activeTab === tab ? 'border-b-2 border-primary text-primary font-title-md' : 'text-on-surface-variant hover:text-secondary'}`}
              >{tab}</button>
            ))}
          </div>
          <div className="flex items-center gap-4 mb-3 md:mb-0">
            <span className="text-label-sm font-bold text-on-surface-variant uppercase tracking-wider">Sort:</span>
            <select className="bg-surface-container-low border border-outline-variant rounded-lg text-body-md font-medium py-1 px-3 outline-none cursor-pointer">
              <option>Recently Updated</option>
              <option>Alphabetical</option>
              <option>Unread First</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-gutter">
          {SUBSCRIBED.map(s => (
            <div
              key={s.title}
              className="group flex flex-col gap-3 cursor-pointer"
              onClick={() => onSeriesClick(ALL_SERIES.find(x => x.title === s.title) || ALL_SERIES[0])}
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-lg border border-outline-variant bg-surface-container-low">
                <img className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" src={s.img} alt={s.title} />
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                {s.unread > 0 && (
                  <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-secondary text-on-secondary font-bold text-[10px] flex items-center justify-center shadow-sm">
                    {s.unread}
                  </div>
                )}
              </div>
              <div className="px-0.5">
                <h4 className="font-title-md text-[16px] truncate leading-snug group-hover:text-secondary transition-colors text-primary">{s.title}</h4>
                <p className="text-on-surface-variant text-label-sm font-medium">{s.sub}</p>
              </div>
            </div>
          ))}

          {/* Explore button */}
          <div className="group flex flex-col gap-3">
            <button className="relative aspect-[3/4] overflow-hidden rounded-lg border-2 border-dashed border-outline-variant flex flex-col items-center justify-center bg-surface-container-low hover:bg-surface-container transition-all hover:border-secondary">
              <span className="material-symbols-outlined text-3xl text-on-surface-variant mb-2 group-hover:text-secondary group-hover:scale-110 transition-all">add_circle</span>
              <span className="text-label-sm font-bold text-on-surface-variant group-hover:text-secondary uppercase">Explore</span>
            </button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter mb-xl">
        {[
          { icon:"auto_stories", label:"Chapters Read",  value:"1,422", bg:"bg-primary-fixed",      iconColor:"text-primary" },
          { icon:"verified_user",label:"Active Subs",    value:"24",    bg:"bg-secondary-container", iconColor:"text-secondary" },
          { icon:"favorite",     label:"Bookmarks",      value:"156",   bg:"bg-outline-variant/30",  iconColor:"text-on-surface-variant" },
        ].map(s => (
          <div key={s.label} className="p-xl rounded-xl flex items-center gap-6" style={{background:'#fff',border:'1px solid #e2e2e2'}}>
            <div className={`w-14 h-14 rounded-full ${s.bg} flex items-center justify-center`}>
              <span className={`material-symbols-outlined text-2xl ${s.iconColor}`}>{s.icon}</span>
            </div>
            <div>
              <h5 className="text-on-surface-variant font-label-sm text-label-sm uppercase tracking-widest mb-1">{s.label}</h5>
              <p className="font-display-lg text-[28px] font-bold text-primary">{s.value}</p>
            </div>
          </div>
        ))}
      </section>

    </main>
  )
}
