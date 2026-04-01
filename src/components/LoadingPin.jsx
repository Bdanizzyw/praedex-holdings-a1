export default function LoadingPin() {
  return (
    <div className="fixed inset-0 bg-obsidian flex flex-col items-center justify-center z-50">
      <div className="relative mb-6">
        <svg width="48" height="64" viewBox="0 0 48 64" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M24 4C13.5 4 5 12.5 5 23C5 38 24 60 24 60C24 60 43 38 43 23C43 12.5 34.5 4 24 4Z"
            stroke="#D4AF37"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            strokeDasharray="200"
            strokeDashoffset="200"
            className="animate-draw-pin"
          />
          <circle cx="24" cy="23" r="6" fill="#D4AF37" opacity="0" className="animate-fade-up" />
        </svg>
        <div className="absolute -inset-4 rounded-full animate-pulse-gold" />
      </div>
      <p className="text-xs tracking-widest uppercase text-muted-foreground">Praedex Holding</p>
    </div>
  );
}