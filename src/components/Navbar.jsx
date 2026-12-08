export default function Navbar({ onHome, onExplore, onTheme, light }) {
  return (
    <nav className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-4">
      <button onClick={onHome} className="flex items-center gap-3 text-left">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-purple-500 text-xl">🧠</span>
        <span><b className="block text-lg tracking-wide">MIND MELT</b><small className="text-slate-400">Video & Creative Portfolio</small></span>
      </button>
      <div className="flex items-center gap-2">
        <button onClick={onExplore} className="rounded-full px-3 py-2 text-sm hover:bg-white/10">Explore</button>
        <button onClick={onTheme} className="rounded-full border border-white/15 px-3 py-2 text-sm">{light ? '🌙' : '☀️'}</button>
      </div>
    </nav>
  )
}