import { useState, useEffect } from 'react'

const CHAPTERS = [
  { num: 10, title: "The Locked Chamber" },
  { num: 11, title: "Dusty Legacies" },
  { num: 12, title: "Whispers in the Hallways" },
  { num: 13, title: "The Crimson Ledger" },
  { num: 14, title: "Echoes of Eternity" },
]

// ── PANEL COMPONENTS ─────────────────────────────────────────────

const CityNightPanel = () => (
  <div className="relative w-full h-full flex items-center justify-center overflow-hidden"
    style={{background:"linear-gradient(180deg,#0d0020 0%,#1a0a2e 40%,#c04a31 100%)"}}>
    {[15,25,10,30,20,8,35,12,28].map((w,i)=>(
      <div key={i} className="absolute bottom-0"
        style={{left:`${i*11+2}%`,width:`${w}px`,height:`${60+i*15}px`,background:"#0d0020",border:"1px solid #c04a31aa"}}/>
    ))}
    <div className="absolute bottom-0 left-0 right-0 h-16"
      style={{background:"linear-gradient(0deg,#c04a3166,transparent)"}}/>
    {/* Character */}
    <div className="absolute bottom-8 left-1/2 -translate-x-1/2" style={{width:70,height:120}}>
      <svg viewBox="0 0 70 120" className="w-full h-full">
        <ellipse cx="35" cy="16" rx="14" ry="15" fill="#2a1a0e"/>
        <path d="M21 31 Q35 24 49 31 L53 78 Q35 84 17 78 Z" fill="#c04a31"/>
        <path d="M17 78 L8 112 Q18 117 24 112 L30 82" fill="#2a1a0e"/>
        <path d="M53 78 L62 112 Q52 117 46 112 L40 82" fill="#2a1a0e"/>
        <path d="M21 52 L4 86 Q0 92 8 94 L24 62" fill="#c04a31"/>
        <path d="M49 52 L66 86 Q70 92 62 94 L46 62" fill="#c04a31"/>
        <ellipse cx="28" cy="14" rx="4.5" ry="4.5" fill="#e6a817" opacity="0.95"/>
        <ellipse cx="42" cy="14" rx="4.5" ry="4.5" fill="#e6a817" opacity="0.95"/>
      </svg>
    </div>
    <div className="absolute top-5 right-4 max-w-[110px] bg-white rounded-2xl px-3 py-2 shadow-lg"
      style={{border:"2.5px solid #1a0a2e"}}>
      <p style={{fontFamily:"Epilogue,sans-serif",fontWeight:800,fontSize:9,color:"#1a0a2e",lineHeight:1.4}}>
        The gods are awake. I can feel them in the network.
      </p>
      <div className="absolute -bottom-3 left-7 w-0 h-0"
        style={{borderLeft:"8px solid transparent",borderRight:"8px solid transparent",borderTop:"12px solid #1a0a2e"}}/>
      <div className="absolute -bottom-2 left-8 w-0 h-0"
        style={{borderLeft:"7px solid transparent",borderRight:"7px solid transparent",borderTop:"10px solid white"}}/>
    </div>
  </div>
)

const MarketPanel = () => (
  <div className="relative w-full h-full overflow-hidden"
    style={{background:"linear-gradient(135deg,#f5e6c8,#e8d4a0)"}}>
    <div className="absolute inset-0 flex items-end justify-around pb-2 px-3">
      {["#c04a31","#e6a817","#9B7EC8"].map((c,i)=>(
        <div key={i} className="flex flex-col items-center">
          <div style={{width:36,height:20,background:c,borderRadius:"4px 4px 0 0",opacity:0.85}}/>
          <div style={{width:44,height:32,background:"#fff8ee",border:`1px solid ${c}`,borderRadius:2}}/>
        </div>
      ))}
    </div>
    <div className="absolute bottom-3 left-4" style={{width:42,height:75}}>
      <svg viewBox="0 0 42 75" className="w-full h-full">
        <ellipse cx="21" cy="11" rx="9" ry="10" fill="#8B5E3C"/>
        <path d="M12 21 Q21 16 30 21 L33 48 Q21 54 9 48 Z" fill="#9B7EC8"/>
        <path d="M9 48 L4 68 Q10 71 14 68 L18 51" fill="#5a3e2b"/>
        <path d="M33 48 L38 68 Q32 71 28 68 L24 51" fill="#5a3e2b"/>
        <ellipse cx="17" cy="10" rx="2.5" ry="2.5" fill="#3a2a1a"/>
        <ellipse cx="25" cy="10" rx="2.5" ry="2.5" fill="#3a2a1a"/>
      </svg>
    </div>
    <div className="absolute top-3 left-14 bg-white rounded-2xl px-2 py-1.5 shadow"
      style={{border:"2px solid #333",maxWidth:95}}>
      <p style={{fontFamily:"Epilogue,sans-serif",fontWeight:700,fontSize:8,color:"#333",lineHeight:1.3}}>
        Amara! Block 7 went dark!
      </p>
      <div className="absolute -bottom-2 left-4 w-0 h-0"
        style={{borderLeft:"6px solid transparent",borderRight:"6px solid transparent",borderTop:"8px solid #333"}}/>
      <div className="absolute -bottom-1.5 left-5 w-0 h-0"
        style={{borderLeft:"5px solid transparent",borderRight:"5px solid transparent",borderTop:"7px solid white"}}/>
    </div>
    <div className="absolute top-2 right-2"
      style={{fontFamily:"Epilogue,sans-serif",fontWeight:900,fontSize:14,color:"#c04a31",transform:"rotate(-8deg)",textShadow:"2px 2px 0 #1a0a2e"}}>
      WHOOSH!
    </div>
  </div>
)

const DataStreamPanel = () => (
  <div className="relative w-full h-full overflow-hidden"
    style={{background:"linear-gradient(135deg,#d4ede8,#a8d8cc)"}}>
    <div className="absolute inset-0"
      style={{backgroundImage:"repeating-linear-gradient(90deg,#3D997022 0px,#3D997022 1px,transparent 1px,transparent 20px),repeating-linear-gradient(180deg,#3D997022 0px,#3D997022 1px,transparent 1px,transparent 20px)"}}/>
    {[{x:20,y:30,r:16,c:"#3D9970"},{x:65,y:20,r:10,c:"#e6a817"},{x:80,y:60,r:7,c:"#c04a31"},{x:40,y:65,r:12,c:"#9B7EC8"}].map((o,i)=>(
      <div key={i} className="absolute rounded-full flex items-center justify-center"
        style={{left:`${o.x}%`,top:`${o.y}%`,width:o.r*2,height:o.r*2,background:o.c,opacity:0.7,transform:"translate(-50%,-50%)"}}>
        <span style={{fontSize:o.r*0.7,color:"white",fontWeight:900}}>{["⚡","◈","∞","✦"][i]}</span>
      </div>
    ))}
    <div className="absolute bottom-2 right-2 bg-white rounded-2xl px-2 py-1.5 shadow"
      style={{border:"2px solid #333",maxWidth:105}}>
      <p style={{fontFamily:"Epilogue,sans-serif",fontWeight:700,fontSize:8,color:"#333",lineHeight:1.3,fontStyle:"italic"}}>
        "The signal... it's not digital. It's ancient."
      </p>
      <div className="absolute -bottom-1 left-5 w-2 h-2 rounded-full bg-white" style={{border:"2px solid #333"}}/>
      <div className="absolute -bottom-3 left-3 w-1.5 h-1.5 rounded-full bg-white" style={{border:"2px solid #333"}}/>
    </div>
  </div>
)

const ConfrontPanel = () => (
  <div className="relative w-full h-full overflow-hidden flex items-center"
    style={{background:"linear-gradient(135deg,#1a0a2e,#2d0a0a)"}}>
    <div className="absolute inset-0"
      style={{backgroundImage:"radial-gradient(circle at 30% 50%, #c04a3133 0%, transparent 60%), radial-gradient(circle at 70% 50%, #e6a81733 0%, transparent 60%)"}}/>
    <div className="absolute left-3 bottom-0" style={{width:46,height:84}}>
      <svg viewBox="0 0 46 84" className="w-full h-full">
        <ellipse cx="23" cy="12" rx="11" ry="12" fill="#8B5E3C"/>
        <path d="M12 24 Q23 18 34 24 L37 58 Q23 64 9 58 Z" fill="#c04a31"/>
        <ellipse cx="18" cy="11" rx="4" ry="4" fill="#e6a817"/>
        <ellipse cx="28" cy="11" rx="4" ry="4" fill="#e6a817"/>
        <path d="M9 58 L4 76 Q11 79 16 76 L21 61" fill="#5a3e2b"/>
        <path d="M37 58 L42 76 Q35 79 30 76 L25 61" fill="#5a3e2b"/>
        <path d="M34 36 L44 28" stroke="#c04a31" strokeWidth="2"/>
      </svg>
    </div>
    <div className="absolute right-3 bottom-0" style={{width:46,height:84,transform:"scaleX(-1)"}}>
      <svg viewBox="0 0 46 84" className="w-full h-full">
        <ellipse cx="23" cy="12" rx="11" ry="12" fill="#5a3e2b"/>
        <path d="M12 24 Q23 18 34 24 L37 58 Q23 64 9 58 Z" fill="#1a0a2e"/>
        <ellipse cx="18" cy="11" rx="4" ry="4" fill="#c04a31"/>
        <ellipse cx="28" cy="11" rx="4" ry="4" fill="#c04a31"/>
        <path d="M9 58 L4 76 Q11 79 16 76 L21 61" fill="#3a2a1a"/>
        <path d="M37 58 L42 76 Q35 79 30 76 L25 61" fill="#3a2a1a"/>
      </svg>
    </div>
    <div className="absolute top-2 left-0 right-0 flex justify-center">
      <div className="bg-white rounded-xl px-2 py-1.5" style={{border:"2px solid white",maxWidth:130}}>
        <p style={{fontFamily:"Epilogue,sans-serif",fontWeight:800,fontSize:9,color:"#1a0a2e",textAlign:"center",lineHeight:1.3}}>
          You're not supposed to be here, Amara.
        </p>
      </div>
    </div>
  </div>
)

const CloseupPanel = () => (
  <div className="relative w-full h-full overflow-hidden" style={{background:"#fff8ee"}}>
    <div className="absolute inset-0 flex items-center justify-center">
      <svg viewBox="0 0 160 130" className="w-full h-full">
        <ellipse cx="80" cy="68" rx="48" ry="52" fill="#8B5E3C"/>
        <ellipse cx="80" cy="24" rx="50" ry="25" fill="#1a0a2e"/>
        <path d="M32 48 Q30 22 42 12 Q62 2 80 6 Q98 2 118 12 Q130 22 128 48" fill="#1a0a2e"/>
        <ellipse cx="62" cy="62" rx="11" ry="10" fill="white"/>
        <ellipse cx="62" cy="62" rx="7" ry="7" fill="#1a0a2e"/>
        <ellipse cx="62" cy="62" rx="3.5" ry="3.5" fill="#e6a817"/>
        <ellipse cx="98" cy="62" rx="11" ry="10" fill="white"/>
        <ellipse cx="98" cy="62" rx="7" ry="7" fill="#1a0a2e"/>
        <ellipse cx="98" cy="62" rx="3.5" ry="3.5" fill="#e6a817"/>
        <path d="M51 49 Q62 45 73 49" stroke="#1a0a2e" strokeWidth="3" fill="none" strokeLinecap="round"/>
        <path d="M87 49 Q98 45 109 49" stroke="#1a0a2e" strokeWidth="3" fill="none" strokeLinecap="round"/>
        <path d="M64 90 Q80 98 96 90" stroke="#5a3e2b" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        <ellipse cx="55" cy="57" rx="3" ry="2" fill="white" opacity="0.4"/>
        <ellipse cx="91" cy="57" rx="3" ry="2" fill="white" opacity="0.4"/>
      </svg>
    </div>
    <div className="absolute bottom-2 right-2"
      style={{fontFamily:"Epilogue,sans-serif",fontWeight:900,fontSize:24,color:"#c04a31",transform:"rotate(5deg)",textShadow:"2px 2px 0 #1a0a2e"}}>
      !
    </div>
  </div>
)

const OrbPanel = () => (
  <div className="relative w-full h-full overflow-hidden"
    style={{background:"linear-gradient(135deg,#f0eaff,#e0d4f8)"}}>
    <div className="absolute inset-0 flex items-center justify-center">
      <svg viewBox="0 0 160 100" className="w-full h-full">
        <path d="M0 80 Q40 70 80 50" stroke="#8B5E3C" strokeWidth="18" fill="none" strokeLinecap="round"/>
        <ellipse cx="90" cy="47" rx="16" ry="14" fill="#8B5E3C"/>
        <path d="M85 33 Q88 21 92 19 Q96 21 95 33" fill="#8B5E3C"/>
        <path d="M95 31 Q100 19 104 18 Q108 20 106 33" fill="#8B5E3C"/>
        <path d="M105 35 Q112 25 115 25 Q118 28 114 39" fill="#8B5E3C"/>
        <circle cx="135" cy="45" r="18" fill="#9B7EC8" opacity="0.3"/>
        <circle cx="135" cy="45" r="12" fill="#9B7EC8" opacity="0.5"/>
        <circle cx="135" cy="45" r="7" fill="#d3bbff"/>
        <circle cx="133" cy="43" r="2" fill="white" opacity="0.8"/>
        {[0,45,90,135,180,225,270,315].map((deg,i)=>(
          <line key={i} x1="135" y1="45"
            x2={135+Math.cos(deg*Math.PI/180)*24}
            y2={45+Math.sin(deg*Math.PI/180)*24}
            stroke="#9B7EC8" strokeWidth="1" opacity="0.4"/>
        ))}
      </svg>
    </div>
    <div className="absolute bottom-2 left-2 right-2 bg-white/80 rounded px-2 py-1">
      <p style={{fontFamily:"Epilogue,sans-serif",fontSize:8,fontStyle:"italic",color:"#434749",lineHeight:1.4}}>
        The orb pulsed with warmth. Ancient. Alive.
      </p>
    </div>
  </div>
)

const ExplosionPanel = () => (
  <div className="relative w-full h-full overflow-hidden"
    style={{background:"linear-gradient(180deg,#0d0020 0%,#1a0a2e 60%,#2d0a4e 100%)"}}>
    <div className="absolute inset-0 flex items-center justify-center">
      <svg viewBox="0 0 240 340" className="w-full h-full">
        {Array.from({length:16},(_,i)=>(
          <line key={i} x1="120" y1="170"
            x2={120+Math.cos(i*22.5*Math.PI/180)*165}
            y2={170+Math.sin(i*22.5*Math.PI/180)*200}
            stroke={["#c04a31","#e6a817","#9B7EC8","#3D9970"][i%4]}
            strokeWidth="3" opacity="0.6"/>
        ))}
        <circle cx="120" cy="170" r="65" fill="#9B7EC8" opacity="0.12"/>
        <circle cx="120" cy="170" r="38" fill="#9B7EC8" opacity="0.22"/>
        <circle cx="120" cy="170" r="20" fill="#d3bbff" opacity="0.8"/>
        <ellipse cx="120" cy="128" rx="16" ry="17" fill="#8B5E3C"/>
        <path d="M104 145 Q120 138 136 145 L140 192 Q120 200 100 192 Z" fill="#c04a31"/>
        <path d="M104 160 L58 138 Q50 134 53 143 L100 168" fill="#c04a31"/>
        <path d="M136 160 L182 138 Q190 134 187 143 L140 168" fill="#c04a31"/>
        <path d="M100 192 L90 228 Q98 232 104 228 L112 196" fill="#5a3e2b"/>
        <path d="M140 192 L150 228 Q142 232 136 228 L128 196" fill="#5a3e2b"/>
        <ellipse cx="113" cy="126" rx="5" ry="5" fill="#e6a817"/>
        <ellipse cx="127" cy="126" rx="5" ry="5" fill="#e6a817"/>
        <circle cx="56" cy="141" r="8" fill="#9B7EC8" opacity="0.9"/>
        <circle cx="184" cy="141" r="8" fill="#9B7EC8" opacity="0.9"/>
      </svg>
    </div>
    <div className="absolute top-5 left-0 right-0 text-center"
      style={{fontFamily:"Epilogue,sans-serif",fontWeight:900,fontSize:32,color:"#e6a817",textShadow:"3px 3px 0 #c04a31, 6px 6px 0 #1a0a2e",letterSpacing:4}}>
      KRAKOOM!
    </div>
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-36 bg-white rounded-2xl px-3 py-2 text-center shadow-xl"
      style={{border:"3px solid #1a0a2e"}}>
      <p style={{fontFamily:"Epilogue,sans-serif",fontWeight:900,fontSize:11,color:"#1a0a2e",lineHeight:1.3}}>
        I AM the Archive now.
      </p>
      <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-0 h-0"
        style={{borderLeft:"10px solid transparent",borderRight:"10px solid transparent",borderBottom:"12px solid #1a0a2e"}}/>
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-0 h-0"
        style={{borderLeft:"8px solid transparent",borderRight:"8px solid transparent",borderBottom:"10px solid white"}}/>
    </div>
  </div>
)

// ── PAGE DEFINITIONS ─────────────────────────────────────────────
// Each entry: { type:'cover'|'spread', pages:[leftPanels, rightPanels] }
// panels array = [{flex, component}]

const BOOK = [
  // Page 0: Cover
  {
    type: 'cover',
    bg: "linear-gradient(180deg,#0d0020 0%,#1a0a2e 50%,#c04a31 100%)",
    content: (series) => (
      <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden">
        {/* Stars */}
        {Array.from({length:40},(_,i)=>(
          <div key={i} className="absolute rounded-full bg-white"
            style={{width:Math.random()*2+1,height:Math.random()*2+1,top:`${Math.random()*70}%`,left:`${Math.random()*100}%`,opacity:Math.random()*0.7+0.3}}/>
        ))}
        {/* Title */}
        <div className="relative z-10 text-center px-8 mb-8">
          <p className="text-white/60 mb-2" style={{fontFamily:"Plus Jakarta Sans,sans-serif",fontSize:11,letterSpacing:8,textTransform:"uppercase"}}>AZANIA PRESENTS</p>
          <h1 style={{fontFamily:"Epilogue,sans-serif",fontWeight:900,fontSize:42,color:"#fff",lineHeight:1.05,textShadow:"0 0 40px #c04a3180",letterSpacing:-1}}>
            {series?.title || 'NEON OBA'}
          </h1>
          <p className="mt-2" style={{fontFamily:"Epilogue,sans-serif",fontWeight:700,fontSize:14,color:"#e6a817",fontStyle:"italic"}}>
            Circuit of the Gods
          </p>
          <div className="mt-4 mx-auto" style={{width:60,height:3,background:"linear-gradient(90deg,#c04a31,#e6a817)"}}/>
        </div>
        {/* Hero figure */}
        <div className="relative z-10" style={{width:160,height:260}}>
          <svg viewBox="0 0 160 260" className="w-full h-full">
            {/* Cape */}
            <path d="M60 80 Q30 140 20 240 Q80 220 80 240 Q80 220 140 240 Q130 140 100 80" fill="#9B7EC8" opacity="0.7"/>
            {/* Body */}
            <ellipse cx="80" cy="45" rx="28" ry="30" fill="#8B5E3C"/>
            <path d="M52 75 Q80 62 108 75 L116 160 Q80 174 44 160 Z" fill="#c04a31"/>
            {/* Arms */}
            <path d="M52 100 L14 160 Q6 168 14 172 L52 116" fill="#c04a31"/>
            <path d="M108 100 L146 160 Q154 168 146 172 L108 116" fill="#c04a31"/>
            {/* Legs */}
            <path d="M44 160 L32 240 Q44 248 54 240 L66 165" fill="#1a0a2e"/>
            <path d="M116 160 L128 240 Q116 248 106 240 L94 165" fill="#1a0a2e"/>
            {/* Face */}
            <path d="M52 30 Q80 10 108 30 Q108 10 80 5 Q52 10 52 30" fill="#1a0a2e"/>
            {/* Glowing eyes */}
            <ellipse cx="68" cy="42" rx="8" ry="8" fill="#e6a817" opacity="0.95"/>
            <ellipse cx="92" cy="42" rx="8" ry="8" fill="#e6a817" opacity="0.95"/>
            <ellipse cx="68" cy="42" rx="4" ry="4" fill="#fff"/>
            <ellipse cx="92" cy="42" rx="4" ry="4" fill="#fff"/>
            {/* Energy hands */}
            <circle cx="14" cy="170" r="12" fill="#9B7EC8" opacity="0.8"/>
            <circle cx="146" cy="170" r="12" fill="#9B7EC8" opacity="0.8"/>
            {/* Glow */}
            <circle cx="14" cy="170" r="20" fill="#9B7EC8" opacity="0.2"/>
            <circle cx="146" cy="170" r="20" fill="#9B7EC8" opacity="0.2"/>
          </svg>
        </div>
        {/* Bottom info */}
        <div className="relative z-10 mt-6 text-center">
          <p style={{fontFamily:"Plus Jakarta Sans,sans-serif",fontSize:10,color:"#fff8",letterSpacing:4,textTransform:"uppercase"}}>Chapter 12</p>
          <p style={{fontFamily:"Epilogue,sans-serif",fontSize:13,color:"#e6a817",fontWeight:700,marginTop:4}}>
            Whispers in the Hallways
          </p>
        </div>
        {/* City silhouette bottom */}
        <div className="absolute bottom-0 left-0 right-0" style={{height:60}}>
          {[15,25,10,30,20,8,35,12,28,18,22,9,32].map((w,i)=>(
            <div key={i} className="absolute bottom-0"
              style={{left:`${i*8}%`,width:`${w}px`,height:`${35+i*4}px`,background:"#0d0020"}}/>
          ))}
        </div>
      </div>
    )
  },
  // Spread 1
  {
    type: 'spread',
    left: [
      { flex: 1, component: <CityNightPanel /> }
    ],
    right: [
      { flex: 1, component: <MarketPanel /> },
      { flex: 1, component: <DataStreamPanel /> }
    ]
  },
  // Spread 2
  {
    type: 'spread',
    left: [
      { flex: 1, component: <ConfrontPanel /> },
      { flex: 1, component: <CloseupPanel /> },
      { flex: 1, component: <OrbPanel /> }
    ],
    right: [
      { flex: 1, component: <ExplosionPanel /> }
    ]
  },
]

// ── FLIP ANIMATION STYLES ─────────────────────────────────────────
const flipStyles = `
  .book-container { perspective: 2400px; }
  .page-flip-right {
    transform-origin: left center;
    animation: flipRight 0.7s cubic-bezier(0.645,0.045,0.355,1.000) forwards;
  }
  .page-flip-left {
    transform-origin: right center;
    animation: flipLeft 0.7s cubic-bezier(0.645,0.045,0.355,1.000) forwards;
  }
  @keyframes flipRight {
    0%   { transform: rotateY(0deg);    z-index:10; box-shadow: 0 0 0 rgba(0,0,0,0); }
    40%  { transform: rotateY(-90deg);  z-index:10; box-shadow: -20px 0 40px rgba(0,0,0,0.3); }
    100% { transform: rotateY(-180deg); z-index:10; box-shadow: 0 0 0 rgba(0,0,0,0); }
  }
  @keyframes flipLeft {
    0%   { transform: rotateY(0deg);   z-index:10; box-shadow: 0 0 0 rgba(0,0,0,0); }
    40%  { transform: rotateY(90deg);  z-index:10; box-shadow: 20px 0 40px rgba(0,0,0,0.3); }
    100% { transform: rotateY(180deg); z-index:10; box-shadow: 0 0 0 rgba(0,0,0,0); }
  }
  .spine-shadow { box-shadow: inset -4px 0 8px rgba(0,0,0,0.15), inset 4px 0 8px rgba(0,0,0,0.15); }
`

// ── MAIN COMPONENT ────────────────────────────────────────────────
export default function Reader({ series, onBack }) {
  const [pageIndex, setPageIndex] = useState(0)
  const [flipping, setFlipping] = useState(false)
  const [flipDir, setFlipDir] = useState('right')
  const [fontSize, setFontSize] = useState(18)
  const [mode, setMode] = useState('light')
  const [tocOpen, setTocOpen] = useState(false)
  const [toolbarPos, setToolbarPos] = useState({ x: null, y: null })
  const [dragging, setDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 })
  const toolbarRef = useState(null)
  const [currentChapter, setCurrentChapter] = useState(12)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  const handleMouseDown = (e) => {
    const el = e.currentTarget.parentElement
    const rect = el.getBoundingClientRect()
    setDragOffset({ x: e.clientX - rect.left, y: e.clientY - rect.top })
    setDragging(true)
  }

  const handleMouseMove = (e) => {
    if (!dragging) return
    const x = e.clientX - dragOffset.x
    const y = e.clientY - dragOffset.y
    setToolbarPos({ x: Math.max(0, Math.min(window.innerWidth - 400, x)), y: Math.max(0, Math.min(window.innerHeight - 80, y)) })
  }

  const handleMouseUp = () => setDragging(false)

  const toolbarStyle = toolbarPos.x !== null
    ? { position: 'fixed', left: toolbarPos.x, top: toolbarPos.y, bottom: 'auto', transform: 'none' }
    : { position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)' }

  const bgColor = mode === 'dark' ? '#1a1a2e' : mode === 'sepia' ? '#f0e6cc' : '#d8d0c8'

  const goNext = () => {
    if (flipping || pageIndex >= BOOK.length - 1) return
    setFlipDir('right')
    setFlipping(true)
    setTimeout(() => { setPageIndex(i => i + 1); setFlipping(false) }, 700)
  }

  const goPrev = () => {
    if (flipping || pageIndex <= 0) return
    setFlipDir('left')
    setFlipping(true)
    setTimeout(() => { setPageIndex(i => i - 1); setFlipping(false) }, 700)
  }

  const current = BOOK[pageIndex]
  const isCover = current.type === 'cover'

  return (
    <div className="min-h-screen flex flex-col" style={{background: bgColor, transition:'background 0.3s'}} onMouseMove={handleMouseMove} onMouseUp={handleMouseUp}>
      <style>{flipStyles}</style>

      {/* Top bar */}
      <header className="sticky top-0 z-50 border-b flex items-center justify-between px-6 h-14"
        style={{background: mode==='dark'?'rgba(26,26,46,0.95)':'rgba(255,255,255,0.95)', backdropFilter:'blur(12px)', borderColor:'#e2e2e2'}}>
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="material-symbols-outlined hover:opacity-60 transition-opacity"
            style={{color:'#181f21'}}>arrow_back</button>
          <div>
            <p className="font-bold text-sm" style={{fontFamily:"Epilogue,sans-serif",color: mode==='dark'?'#fff':'#181f21'}}>
              {series?.title || 'Neon Oba'}
            </p>
            <p className="text-xs" style={{color:'#747879',fontFamily:"Plus Jakarta Sans,sans-serif"}}>
              {isCover ? 'Cover' : `Chapter ${currentChapter} · Pages ${pageIndex*2-1}–${pageIndex*2}`}
            </p>
          </div>
        </div>
        <button onClick={() => setTocOpen(o => !o)} className="flex items-center gap-1 text-xs hover:opacity-60 transition-opacity"
          style={{color:'#434749',fontFamily:"Plus Jakarta Sans,sans-serif"}}>
          <span className="material-symbols-outlined" style={{fontSize:20}}>menu_book</span>
          <span className="hidden md:block">Contents</span>
        </button>
      </header>

      {/* TOC Sidebar */}
      <aside className="fixed top-0 h-full z-[70] overflow-y-auto transition-all duration-300 shadow-xl"
        style={{right: tocOpen ? 0 : -300, width:300, background:'#fff', padding:24}}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="font-bold text-lg" style={{fontFamily:"Epilogue,sans-serif"}}>Contents</h2>
          <button className="material-symbols-outlined" onClick={() => setTocOpen(false)}>close</button>
        </div>
        <nav className="space-y-1">
          {CHAPTERS.map(ch => (
            <button key={ch.num} onClick={() => { setCurrentChapter(ch.num); setPageIndex(0); setTocOpen(false) }}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors"
              style={{background: ch.num===currentChapter?'#dde4e6':'transparent', fontWeight:ch.num===currentChapter?700:400,
                fontFamily:"Plus Jakarta Sans,sans-serif", borderLeft:ch.num===currentChapter?'3px solid #181f21':'3px solid transparent', color:'#1a1c1c'}}>
              Ch.{ch.num}: {ch.title}
            </button>
          ))}
        </nav>
      </aside>
      {tocOpen && <div className="fixed inset-0 z-[65] bg-black/20" onClick={() => setTocOpen(false)}/>}

      {/* Book */}
      <div className="flex-1 flex items-center justify-center p-2 md:p-3 book-container">
        <div style={{width:'98vw', maxWidth:'98vw', position:'relative'}}>

          {isCover ? (
            // ── COVER ──
            <div
              className={flipping ? `page-flip-${flipDir}` : ''}
              style={{width:'100%',maxWidth:560,margin:'0 auto',aspectRatio:'3/4',borderRadius:4,overflow:'hidden',
                boxShadow:'8px 8px 40px rgba(0,0,0,0.5), -2px 0 8px rgba(0,0,0,0.2)',
                border:'2px solid rgba(255,255,255,0.1)'}}
            >
              {current.content(series)}
            </div>
          ) : (
            // ── SPREAD ──
            <div className="relative flex"
              style={{width:'100%',aspectRatio:'2/1.15',boxShadow:'0 20px 60px rgba(0,0,0,0.4)',borderRadius:4}}>

              {/* Left page */}
              <div
                className={`w-1/2 h-full overflow-hidden relative ${flipping && flipDir==='left' ? 'page-flip-left' : ''}`}
                style={{borderRadius:'4px 0 0 4px', border:'2px solid #1a1c1c', borderRight:'none'}}
              >
                <div className="flex flex-col h-full">
                  {current.left.map((p,i) => (
                    <div key={i} className="overflow-hidden" style={{flex:p.flex, borderBottom: i<current.left.length-1?'1.5px solid #1a1c1c':'none'}}>
                      {p.component}
                    </div>
                  ))}
                </div>
                {/* Page shadow on right edge */}
                <div className="absolute right-0 top-0 bottom-0 w-6 pointer-events-none"
                  style={{background:"linear-gradient(to left, rgba(0,0,0,0.18), transparent)"}}/>
                {/* Page number */}
                <div className="absolute bottom-2 left-4 text-xs" style={{fontFamily:"Epilogue,sans-serif",color:"rgba(0,0,0,0.3)"}}>{pageIndex*2-1}</div>
              </div>

              {/* Spine */}
              <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 z-20 spine-shadow"
                style={{width:14, background:"linear-gradient(90deg,rgba(0,0,0,0.25) 0%,rgba(255,255,255,0.08) 45%,rgba(255,255,255,0.12) 55%,rgba(0,0,0,0.25) 100%)"}}>
                {[25,50,75].map(pct=>(
                  <div key={pct} className="absolute w-1.5 h-1.5 rounded-full"
                    style={{top:`${pct}%`,left:'50%',transform:'translate(-50%,-50%)',background:'rgba(0,0,0,0.2)'}}/>
                ))}
              </div>

              {/* Right page */}
              <div
                className={`w-1/2 h-full overflow-hidden relative ${flipping && flipDir==='right' ? 'page-flip-right' : ''}`}
                style={{borderRadius:'0 4px 4px 0', border:'2px solid #1a1c1c', borderLeft:'none'}}
              >
                <div className="flex flex-col h-full">
                  {current.right.map((p,i) => (
                    <div key={i} className="overflow-hidden" style={{flex:p.flex, borderBottom: i<current.right.length-1?'1.5px solid #1a1c1c':'none'}}>
                      {p.component}
                    </div>
                  ))}
                </div>
                {/* Page shadow on left edge */}
                <div className="absolute left-0 top-0 bottom-0 w-6 pointer-events-none"
                  style={{background:"linear-gradient(to right, rgba(0,0,0,0.18), transparent)"}}/>
                <div className="absolute bottom-2 right-4 text-xs" style={{fontFamily:"Epilogue,sans-serif",color:"rgba(0,0,0,0.3)"}}>{pageIndex*2}</div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* ── FLOATING TOOLBAR ── */}
      <div style={{...toolbarStyle, zIndex:50}}>
        <div className="flex items-center gap-5 px-6 py-3 rounded-full shadow-2xl"
          style={{background:'rgba(255,255,255,0.96)', backdropFilter:'blur(20px)', border:'1px solid rgba(0,0,0,0.1)', boxShadow:'0 20px 40px rgba(0,0,0,0.15)', cursor: dragging ? 'grabbing' : 'default'}}>
          {/* Drag handle */}
          <div onMouseDown={handleMouseDown} className="cursor-grab active:cursor-grabbing flex items-center" title="Drag to move">
            <span className="material-symbols-outlined" style={{fontSize:16,color:'#c3c7c8'}}>drag_indicator</span>
          </div>
          <div style={{width:1,height:24,background:'#e2e2e2'}}/>

          {/* Prev page */}
          <button onClick={goPrev} disabled={pageIndex===0||flipping}
            className="flex items-center gap-1 text-xs font-semibold transition-all disabled:opacity-30"
            style={{fontFamily:"Plus Jakarta Sans,sans-serif",color:'#181f21'}}>
            <span className="material-symbols-outlined" style={{fontSize:20}}>chevron_left</span>
            <span className="hidden md:block">Prev</span>
          </button>

          <div style={{width:1,height:24,background:'#e2e2e2'}}/>

          {/* Font size */}
          <div className="flex items-center gap-2">
            <button onClick={() => setFontSize(f=>Math.max(14,f-2))}
              className="material-symbols-outlined hover:opacity-60 transition-opacity"
              style={{fontSize:20,color:'#434749'}}>text_decrease</button>
            <span className="text-xs font-bold" style={{fontFamily:"Epilogue,sans-serif",color:'#181f21',width:12,textAlign:'center'}}>A</span>
            <button onClick={() => setFontSize(f=>Math.min(32,f+2))}
              className="material-symbols-outlined hover:opacity-60 transition-opacity"
              style={{fontSize:26,color:'#434749'}}>text_increase</button>
          </div>

          <div style={{width:1,height:24,background:'#e2e2e2'}}/>

          {/* Mode toggles */}
          <div className="flex items-center gap-2">
            {[
              {k:'light', bg:'#ffffff', dot:'#e2e2e2'},
              {k:'sepia',  bg:'#f4ecd8', dot:'#a08060'},
              {k:'dark',   bg:'#1a1a2e', dot:'#444'},
            ].map(m=>(
              <button key={m.k} onClick={()=>setMode(m.k)}
                className="w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all hover:scale-110"
                style={{background:m.bg, borderColor: mode===m.k?'#181f21':'#c3c7c8'}}>
                <span className="w-3 h-3 rounded-full" style={{background:m.dot}}/>
              </button>
            ))}
          </div>

          <div style={{width:1,height:24,background:'#e2e2e2'}}/>

          {/* Chapter picker */}
          <select value={currentChapter} onChange={e=>{setCurrentChapter(Number(e.target.value));setPageIndex(0)}}
            className="text-xs font-semibold outline-none cursor-pointer"
            style={{fontFamily:"Plus Jakarta Sans,sans-serif",color:'#434749',background:'transparent',border:'none'}}>
            {CHAPTERS.map(ch=>(
              <option key={ch.num} value={ch.num}>Ch.{ch.num}</option>
            ))}
          </select>

          <div style={{width:1,height:24,background:'#e2e2e2'}}/>

          {/* Next page */}
          <button onClick={goNext} disabled={pageIndex>=BOOK.length-1||flipping}
            className="flex items-center gap-1 text-xs font-semibold transition-all disabled:opacity-30"
            style={{fontFamily:"Plus Jakarta Sans,sans-serif",color:'#181f21'}}>
            <span className="hidden md:block">Next</span>
            <span className="material-symbols-outlined" style={{fontSize:20}}>chevron_right</span>
          </button>

        </div>
      </div>

    </div>
  )
}
