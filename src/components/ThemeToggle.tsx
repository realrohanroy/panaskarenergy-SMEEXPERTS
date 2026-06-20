import { useEffect, useState } from 'react';
import { Power } from 'lucide-react';

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return (
    <div className="fixed bottom-8 right-8 z-50 flex items-center gap-4">
      <span className="text-xs font-semibold uppercase tracking-widest text-black dark:text-white transition-colors duration-500 hidden md:block">
        {isDark ? "Grid Offline" : "Grid Online"}
      </span>
      <button 
        onClick={() => setIsDark(!isDark)}
        className={`relative flex items-center justify-center w-16 h-16 rounded-full border shadow-2xl transition-all duration-500 ${
          isDark 
            ? 'border-white/20 bg-zinc-900 hover:bg-zinc-800' 
            : 'border-amber-400 bg-amber-50 hover:bg-amber-100 shadow-[0_0_30px_rgba(245,158,11,0.5)]'
        }`}
        aria-label="Toggle Power"
      >
        <div className="relative z-10 flex items-center justify-center">
          {isDark ? (
            <Power className="w-7 h-7 text-gray-500" />
          ) : (
            <Power className="w-7 h-7 text-amber-500 drop-shadow-[0_0_8px_rgba(245,158,11,0.8)]" />
          )}
        </div>
      </button>
    </div>
  );
};
