export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center px-8">
      <div className="space-y-6">

        {/* Eyebrow — gold, monospace, small caps */}
        <p className="font-mono text-gold text-xs tracking-[0.25em] uppercase">
          Portfolio
        </p>

        {/* Headline — Playfair Display */}
        <h1 className="font-display text-7xl text-text leading-none">
          Wasif Karim
        </h1>

        {/* Subtitle — DM Sans */}
        <p className="font-body text-muted text-xl">
          Backend Engineer
        </p>

      </div>
    </main>
  );
}
