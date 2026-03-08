export function CashflowSankey() {
  return (
    <div className="w-full h-[200px] relative mt-4">
      <svg width="100%" height="100%" viewBox="0 0 800 200" preserveAspectRatio="none">
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f97316" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9ca3af" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="grad3" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#ef4444" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="grad4" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#9ca3af" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Left side (Income) */}
        <rect x="0" y="20" width="8" height="20" fill="#f97316" rx="4" />
        <rect x="0" y="50" width="8" height="80" fill="#9ca3af" rx="4" />

        {/* Middle (Cash Flow) */}
        <rect x="300" y="20" width="8" height="160" fill="#10b981" rx="4" />

        {/* Right side (Expenses) */}
        <rect x="792" y="20" width="8" height="60" fill="#ef4444" rx="4" />
        <rect x="792" y="90" width="8" height="15" fill="#ef4444" rx="4" />
        <rect x="792" y="110" width="8" height="10" fill="#f97316" rx="4" />
        <rect x="792" y="125" width="8" height="5" fill="#3b82f6" rx="4" />
        <rect x="792" y="135" width="8" height="5" fill="#8b5cf6" rx="4" />
        <rect x="792" y="145" width="8" height="5" fill="#f59e0b" rx="4" />
        <rect x="792" y="155" width="8" height="25" fill="#9ca3af" rx="4" />

        {/* Paths */}
        <path d="M 8 30 C 150 30, 150 40, 300 40 L 300 60 C 150 60, 150 50, 8 50 Z" fill="url(#grad1)" />
        <path d="M 8 60 C 150 60, 150 100, 300 100 L 300 180 C 150 180, 150 130, 8 130 Z" fill="url(#grad2)" />
        
        <path d="M 308 40 C 550 40, 550 30, 792 30 L 792 80 C 550 80, 550 60, 308 60 Z" fill="url(#grad3)" />
        <path d="M 308 70 C 550 70, 550 160, 792 160 L 792 180 C 550 180, 550 180, 308 180 Z" fill="url(#grad4)" />
      </svg>

      {/* Labels */}
      <div className="absolute top-[10px] left-[16px] text-[10px]">
        <div className="font-medium">Food & Dining</div>
        <div className="text-zinc-500">$827.78</div>
      </div>
      <div className="absolute top-[60px] left-[16px] text-[10px]">
        <div className="font-medium">Uncategorized</div>
        <div className="text-zinc-500">$3,001.00</div>
      </div>

      <div className="absolute top-[90px] left-[316px] text-[10px]">
        <div className="font-medium">Cash Flow</div>
        <div className="text-zinc-500">$11,927.15</div>
      </div>

      <div className="absolute top-[30px] right-[16px] text-[10px] text-right">
        <div className="font-medium">Housing</div>
        <div className="text-zinc-500">$5,242.00</div>
      </div>
      <div className="absolute top-[155px] right-[16px] text-[10px] text-right">
        <div className="font-medium">Uncategorized</div>
        <div className="text-zinc-500">$3,326.00</div>
      </div>
    </div>
  );
}
