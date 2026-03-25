import { useState } from 'react'

// ─── IMPORT YOUR ASSETS HERE ───────────────────────────────────────────────
import gamePoster  from './assets/poster.png'       // overview portrait poster
import einsteinImg from './assets/einstein.png'
import teslaImg    from './assets/tesla.png'
import newtonImg   from './assets/newton.png'
import galileoImg    from './assets/galileo.png'
import darwinImg   from './assets/darwin.png'
import oppenheimerImg  from './assets/oppenheimer.png'
// ───────────────────────────────────────────────────────────────────────────

const scientists = [
  {
    name: 'ALBERT EINSTEIN',
    type: 'PHYSICIST · SPACE-TIME TYPE',
    bio: 'Master of relativity. Einstein warps the battlefield itself, slowing time around enemies and bending light beams into devastating rays.',
    img: einsteinImg,
    accent: '#FFE600',
    accentClass: 'text-yellow-400',
    borderClass: 'border-yellow-400',
    bgClass: 'bg-yellow-400',
    stats: { power: 75, speed: 60, defense: 55, intellect: 98 },
    move: 'RELATIVITY RIFT — Time Dilation Strike',
  },
  {
    name: 'NIKOLA TESLA',
    type: 'INVENTOR · LIGHTNING TYPE',
    img: teslaImg,
    accent: '#00F5FF',
    accentClass: 'text-cyan-400',
    borderClass: 'border-cyan-400',
    bgClass: 'bg-cyan-400',
    bio: 'The lord of electricity. Tesla summons cascading lightning coils and AC current blasts that chain between enemies. His Tesla Coil super charges the entire stage.',
    stats: { power: 88, speed: 80, defense: 50, intellect: 90 },
    move: 'TESLA SURGE — Coil Overload Burst',
  },
  {
    name: 'ISAAC NEWTON',
    type: 'MATHEMATICIAN · GRAVITY TYPE',
    img: newtonImg,
    accent: '#39FF14',
    accentClass: 'text-green-400',
    borderClass: 'border-green-400',
    bgClass: 'bg-green-400',
    bio: 'What goes up must come down — hard. Newton commands gravitational pull, launching debris and opponents skyward before slamming them back to earth.',
    stats: { power: 92, speed: 45, defense: 78, intellect: 95 },
    move: 'GRAVITY WELL — Orbital Collapse',
  },
  {
  name: 'GALILEO GALILEI',
  type: 'ASTRONOMER · CELESTIAL TYPE',
  img: galileoImg,
  accent: '#FF2D55',
  accentClass: 'text-rose-500',
  borderClass: 'border-rose-500',
  bgClass: 'bg-rose-500',
  bio: 'Father of observational astronomy. Galileo turns the cosmos into a weapon — raining down celestial bodies, bending starlight into blinding beams, and pulling moons from orbit to crush his opponents.',
  stats: { power: 82, speed: 70, defense: 65, intellect: 97 },
  move: 'CELESTIAL DROP — Orbital Impact Strike',
},
  {
    name: 'CHARLES DARWIN',
    type: 'BIOLOGIST · EVOLUTION TYPE',
    img: darwinImg,
    accent: '#FF8C00',
    accentClass: 'text-orange-500',
    borderClass: 'border-orange-500',
    bgClass: 'bg-orange-500',
    bio: 'Survival of the fittest, incarnate. Darwin adapts mid-battle, evolving new traits each round. The longer the fight, the stronger and more unpredictable he becomes.',
    stats: { power: 65, speed: 72, defense: 80, intellect: 88 },
    move: 'FINAL FORM — Apex Evolution Burst',
  },
  {
  name: 'J. ROBERT OPPENHEIMER',
  type: 'PHYSICIST · NUCLEAR TYPE',
  img: oppenheimerImg,
  accent: '#BF00FF',
  accentClass: 'text-purple-500',
  borderClass: 'border-purple-500',
  bgClass: 'bg-purple-500',
  bio: 'Father of the atomic bomb. Oppenheimer channels the destructive power of nuclear fission — detonating shockwaves that level the arena and leaving radioactive fallout that no one can escape.',
  stats: { power: 100, speed: 55, defense: 85, intellect: 100 },
  move: 'TRINITY TEST — Nuclear Detonation',
},
]

const statLabels = ['power', 'speed', 'defense', 'intellect']

function StatBar({ label, value, accent, bgClass }) {
  return (
    <div className="flex items-center gap-2">
      <span className="font-pixel text-gray-600 w-16 shrink-0" style={{ fontSize: '7px' }}>
        {label.toUpperCase()}
      </span>
      <div className="flex-1 h-2 bg-white/5 border border-white/10 overflow-hidden">
        <div
          className={`h-full ${bgClass} transition-all duration-1000`}
          style={{ width: `${value}%`, boxShadow: `0 0 6px ${accent}` }}
        />
      </div>
    </div>
  )
}

function CharCard({ s }) {
  return (
    <div className="bg-[#0C0C1A] border border-gray-800 overflow-hidden transition-transform duration-150 hover:-translate-y-1 cursor-pointer relative">
      {/* top accent bar */}
      <div
        className="absolute top-0 left-0 right-0 h-[3px] z-10"
        style={{ background: s.accent, boxShadow: `0 0 10px ${s.accent}` }}
      />

      {/* character portrait — tall portrait ratio */}
      <div className="w-full bg-black/40 border-b border-gray-800 overflow-hidden mt-[3px]"
           style={{ aspectRatio: '3/4' }}>
        <img
          src={s.img}
          alt={s.name}
          className="w-full h-full object-cover object-top"
        />
      </div>

      {/* info */}
      <div className="p-4">
        <p className={`font-pixel ${s.accentClass} mb-1`}
           style={{ fontSize: '11px', textShadow: `0 0 8px ${s.accent}` }}>
          {s.name}
        </p>
        <p className="font-pixel text-white/30 tracking-widest mb-3" style={{ fontSize: '7px' }}>
          {s.type}
        </p>
        <p className="font-vt text-lg text-gray-400 leading-relaxed mb-3">{s.bio}</p>

        <div className="flex flex-col gap-2 mb-3">
          {statLabels.map(label => (
            <StatBar key={label} label={label} value={s.stats[label]} accent={s.accent} bgClass={s.bgClass} />
          ))}
        </div>

        <div className={`border-l-2 ${s.borderClass} pl-3 py-1`} style={{ background: `${s.accent}10` }}>
          <p className={`font-pixel ${s.accentClass} mb-1`}
             style={{ fontSize: '7px', textShadow: `0 0 6px ${s.accent}` }}>
            ⚡ SIGNATURE MOVE
          </p>
          <p className="font-vt text-lg text-white">{s.move}</p>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const [tab, setTab] = useState('overview')

  return (
    <div
      className="min-h-screen text-white overflow-x-hidden"
      style={{ backgroundColor: '#07070F', fontFamily: '"VT323", monospace' }}
    >
      {/* scanlines */}
      <div
        className="fixed inset-0 pointer-events-none z-50"
        style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.13) 2px, rgba(0,0,0,0.13) 4px)' }}
      />
      {/* vignette */}
      <div
        className="fixed inset-0 pointer-events-none z-40"
        style={{ background: 'radial-gradient(ellipse at center, transparent 55%, rgba(0,0,0,0.75) 100%)' }}
      />

      {/* ── HEADER ── */}
      <header className="text-center pt-10 pb-4 px-4 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
             style={{ background: 'linear-gradient(to bottom, rgba(255,45,85,0.08), transparent)' }} />
        <p className="font-pixel text-yellow-400 tracking-widest mb-3"
           style={{ fontSize: '9px', animation: 'blink 1s step-end infinite' }}>
          ★ INSERT COIN TO CONTINUE ★
        </p>
        <h1 className="font-pixel text-yellow-400 leading-tight tracking-wider"
            style={{ fontSize: 'clamp(20px, 6vw, 50px)', textShadow: '4px 4px 0 #FF2D55, 0 0 40px rgba(255,230,0,0.8)' }}>
          Mind Over Matter
        </h1>
        <p className="font-pixel text-cyan-400 tracking-[3px] mt-3"
           style={{ fontSize: '9px', textShadow: '0 0 10px #00F5FF' }}>
          WHERE GENIUS BECOMES POWER
        </p>
      </header>

      {/* ── MARQUEE ── */}
      <div className="overflow-hidden bg-rose-500 py-[6px] my-3">
        <span className="font-pixel text-black tracking-widest whitespace-nowrap inline-block"
              style={{ fontSize: '8px', animation: 'marquee 22s linear infinite' }}>
          ★ E=MC² ★ PLAYER 1 WINS ★ THEORY OF RELATIVITY ACTIVATED ★ TESLA COIL SURGE ★ FLAWLESS VICTORY ★ NEW CHALLENGER ★ ROUND 1 FIGHT ★ K.O. ★ GRAVITY SMASH ★ QUANTUM COMBO ★ Mind Over Matter ★
        </span>
      </div>

      {/* ── TABS ── */}
      <nav className="flex justify-center gap-2 px-4 py-4 flex-wrap">
        {[['overview', 'OVERVIEW'], ['characters', 'CHARACTERS']].map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className="font-pixel tracking-wide transition-all duration-100 px-4 py-3 border-2"
            style={{
              fontSize: '9px',
              background: tab === id ? '#FFE600' : '#0C0C1A',
              color: tab === id ? '#000' : '#6b7280',
              borderColor: tab === id ? '#FFE600' : '#374151',
              boxShadow: tab === id ? '0 0 18px rgba(255,230,0,0.5)' : 'none',
            }}
          >
            [ {label} ]
          </button>
        ))}
      </nav>

      {/* ── MAIN ── */}
      <main className="max-w-3xl mx-auto px-4 pb-16">

        {/* ── OVERVIEW ── */}
        {tab === 'overview' && (
          <div>

            {/* Game poster — portrait, centered */}
            <div className="flex justify-center mb-6">
              <div
                className="relative border-2 border-yellow-400 overflow-hidden"
                style={{
                  width: '260px',   // ← adjust width to taste
                  boxShadow: '0 0 30px rgba(255,230,0,0.25), 0 0 60px rgba(255,45,85,0.15)',
                }}
              >
                <div className="absolute top-0 left-0 right-0 h-[3px] z-10"
                     style={{ background: '#FFE600', boxShadow: '0 0 10px #FFE600' }} />
                <img
                  src={gamePoster}
                  alt="Mind Over Matter — Game Poster"
                  className="w-full block"
                />
              </div>
            </div>

            {/* description */}
            <div className="bg-[#0C0C1A] border border-gray-800 p-5 mb-5 relative">
              <div className="absolute top-0 left-0 right-0 h-[3px]"
                   style={{ background: '#00F5FF', boxShadow: '0 0 10px #00F5FF' }} />
              <p className="font-pixel text-cyan-400 tracking-widest mb-4"
                 style={{ fontSize: '9px', textShadow: '0 0 8px #00F5FF' }}>
                GAME OVERVIEW
              </p>
              <p className="font-vt text-xl text-gray-300 leading-relaxed">
                Welcome to <span className="text-yellow-400">Mind Over Matter</span> — the fighting game where
                history's greatest scientific minds settle their rivalries in the arena. Einstein bends
                space-time, Tesla unleashes electrical storms, and Newton commands the very force of gravity.
                <br /><br />
                Each scientist fights using their real-world discoveries as weapons. Master their theories,
                chain their formulas into devastating combos, and prove once and for all whose intellect —
                and whose fists — reign supreme.
              </p>
            </div>

            {/* stats */}
            <div className="bg-[#0C0C1A] border border-gray-800 p-5 mb-5 relative">
              <div className="absolute top-0 left-0 right-0 h-[3px]"
                   style={{ background: '#FFE600', boxShadow: '0 0 10px #FFE600' }} />
              <p className="font-pixel text-yellow-400 tracking-widest mb-4"
                 style={{ fontSize: '9px', textShadow: '0 0 8px rgba(255,230,0,0.6)' }}>
                GAME STATS
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[['6', 'SCIENTISTS'], ['8', 'ARENAS'], ['2P', 'VS MODE'], ['60', 'FPS']].map(([val, label]) => (
                  <div key={label} className="border border-cyan-400/20 bg-cyan-400/5 p-3 text-center">
                    <span className="font-pixel text-yellow-400 text-lg block"
                          style={{ textShadow: '0 0 8px rgba(255,230,0,0.5)' }}>{val}</span>
                    <span className="font-vt text-gray-400 text-base tracking-wider mt-1 block">{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* screenshots */}
            <div className="bg-[#0C0C1A] border border-gray-800 p-5 relative">
              <div className="absolute top-0 left-0 right-0 h-[3px]"
                   style={{ background: '#39FF14', boxShadow: '0 0 10px #39FF14' }} />
              <p className="font-pixel text-green-400 tracking-widest mb-4"
                 style={{ fontSize: '9px', textShadow: '0 0 8px #39FF14' }}>
                SCREENSHOTS
              </p>
              {/*
                Replace each placeholder div below with:
                <img src={screenshotImg} alt="..." className="w-full aspect-video object-cover" />
                after importing your screenshot files at the top.
              */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[1,2,3,4,5,6].map(n => (
                  <div key={n}
                       className="aspect-video border border-dashed border-yellow-400/20 hover:border-yellow-400/50 flex items-center justify-center transition-colors">
                    <span className="font-pixel text-yellow-400/25 text-center leading-relaxed" style={{ fontSize: '7px' }}>
                      SCR 0{n}<br />PLACE IMAGE
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ── SCIENTISTS ── */}
        {tab === 'characters' && (
          <div>
            <div className="text-center py-6">
              <p className="font-pixel text-rose-500 tracking-widest"
                 style={{ fontSize: 'clamp(12px,4vw,20px)', textShadow: '3px 3px 0 #800, 0 0 20px rgba(255,45,85,0.8)' }}>
                ★ CHOOSE YOUR SCIENTIST ★
              </p>
              <p className="font-pixel text-cyan-400 tracking-[3px] mt-2"
                 style={{ fontSize: '8px', textShadow: '0 0 8px #00F5FF' }}>
                6 GENIUSES · 1 ARENA · NO RULES
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {scientists.map(s => <CharCard key={s.name} s={s} />)}
            </div>
            <p className="font-pixel text-gray-800 tracking-widest text-center mt-8"
               style={{ fontSize: '8px', animation: 'blink 1.5s step-end infinite' }}>
              MORE SCIENTISTS UNLOCKABLE IN STORY MODE
            </p>
          </div>
        )}

      </main>

      {/* ── FOOTER ── */}
      <footer className="text-center py-8 px-4 border-t border-gray-900 mt-4">
        <p className="font-pixel text-yellow-400 tracking-widest"
           style={{ fontSize: '10px', textShadow: '0 0 8px rgba(255,230,0,0.4)' }}>
          Mind Over Matter
        </p>
        <p className="font-vt text-gray-700 text-base tracking-widest mt-1">
          © 2025 YOUR STUDIO NAME · ALL RIGHTS RESERVED
        </p>
        <div className="flex justify-center gap-2 mt-3 text-lg">❤️ ❤️ ❤️</div>
        <p className="font-pixel text-gray-800 tracking-widest mt-3"
           style={{ fontSize: '7px', animation: 'blink 1s step-end infinite' }}>
          GAME OVER — INSERT COIN TO CONTINUE
        </p>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap');
        .font-pixel { font-family: 'Press Start 2P', monospace; }
        .font-vt    { font-family: 'VT323', monospace; }
        @keyframes blink   { 50% { opacity: 0; } }
        @keyframes marquee { from { transform: translateX(100vw); } to { transform: translateX(-100%); } }
      `}</style>
    </div>
  )
}