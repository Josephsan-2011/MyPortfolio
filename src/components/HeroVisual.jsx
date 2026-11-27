export default function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
      {/* Ambient lighting behind the composition */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute left-[4%] top-[2%] h-[68%] w-[68%] rounded-full blur-[70px]"
          style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.34), transparent 70%)' }}
        />
        <div
          className="absolute bottom-[0%] right-[0%] h-[62%] w-[62%] rounded-full blur-[74px]"
          style={{ background: 'radial-gradient(circle, rgba(96,165,250,0.3), transparent 70%)' }}
        />
      </div>

      {/* Main browser window */}
      <div className="relative mx-auto w-[88%] sm:w-[86%]">
        <div className="glass overflow-hidden rounded-[18px] shadow-[0_50px_100px_-46px_rgba(0,0,0,1)] ring-1 ring-white/[0.08]">
          {/* Browser chrome */}
          <div className="flex items-center gap-2 border-b border-white/[0.07] bg-white/[0.02] px-3 py-2.5">
            <span className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/15" />
              <span className="h-2 w-2 rounded-full bg-white/10" />
            </span>
            <span className="ml-1 flex-1 truncate rounded-full border border-white/[0.06] bg-black/30 px-2.5 py-1 font-mono text-[9px] text-muted/80">
              aurel.dev
            </span>
            <span className="hidden h-1.5 w-1.5 rounded-full bg-electric/70 sm:block" />
          </div>

          {/* Page content */}
          <div className="relative overflow-hidden bg-[#08080e] p-4">
            <div
              className="pointer-events-none absolute -right-10 -top-14 h-40 w-40 rounded-full blur-[46px]"
              style={{ background: 'radial-gradient(circle, rgba(167,139,250,0.4), transparent 70%)' }}
            />
            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-[3px] bg-gradient-to-br from-neon to-electric" />
                <span className="h-1.5 w-10 rounded-full bg-white/20" />
              </div>
              <div className="flex items-center gap-2">
                <span className="h-1 w-5 rounded-full bg-white/12" />
                <span className="h-1 w-5 rounded-full bg-white/12" />
                <span className="h-1 w-4 rounded-full bg-white/10" />
                <span className="h-3.5 w-10 rounded-full bg-neon/70" />
              </div>
            </div>

            <div className="relative mt-5">
              <span className="inline-block h-1 w-12 rounded-full bg-electric/60" />
              <div className="mt-2.5 h-2.5 w-[78%] rounded-full bg-gradient-to-r from-white/70 via-white/40 to-white/10" />
              <div className="mt-2 h-2.5 w-[58%] rounded-full bg-white/20" />
              <div className="mt-3 h-1 w-[64%] rounded-full bg-white/10" />
              <div className="mt-1.5 h-1 w-[46%] rounded-full bg-white/10" />
              <div className="mt-4 flex gap-2">
                <span className="h-5 w-16 rounded-full bg-gradient-to-r from-neon to-electric" />
                <span className="h-5 w-14 rounded-full border border-white/15" />
              </div>
            </div>

            <div className="relative mt-5 grid grid-cols-3 gap-2">
              {[0, 1, 2].map((item) => (
                <div
                  key={item}
                  className="rounded-lg border border-white/[0.07] bg-white/[0.03] p-2"
                  style={{ boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.04)' }}
                >
                  <span className="block h-1.5 w-1.5 rounded-full bg-neon/60" />
                  <span className="mt-2 block h-1 w-full rounded-full bg-white/14" />
                  <span className="mt-1 block h-1 w-2/3 rounded-full bg-white/10" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Code window */}
      <div className="absolute -bottom-12 -left-1 w-[64%] max-w-[290px] rotate-[-5deg] sm:-left-8">
        <div className="animate-[floatY_11s_ease-in-out_infinite] [animation-delay:-2.5s]">
          <div className="glass overflow-hidden rounded-xl shadow-[0_40px_70px_-40px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-1.5 border-b border-white/[0.06] px-2.5 py-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent/60" />
              <span className="h-1.5 w-1.5 rounded-full bg-neon/40" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
              <span className="ml-1 font-mono text-[9px] text-muted/80">hero.jsx</span>
            </div>
            <pre className="overflow-hidden px-3 py-2.5 font-mono text-[9.5px] leading-[1.75] text-muted/90 sm:text-[10px]">
              <code>
                <span className="text-accent/90">const</span>{' '}
                <span className="text-mist/90">feel</span> = {'{'}
                {'\n'}  mood: <span className="text-electric">'ambient'</span>,
                {'\n'}  glow: <span className="text-electric">'soft'</span>,
                {'\n'}  speed: <span className="text-neon">1.2</span>,
                {'\n'}
                {'}'}
                {'\n\n'}
                <span className="text-white/25">// ship it</span>
              </code>
            </pre>
          </div>
        </div>
      </div>

      {/* AI assistant card */}
      <div className="absolute -right-1 top-4 w-[56%] max-w-[228px] rotate-[4deg] sm:-right-6 sm:top-0">
        <div className="animate-[floatY_9.5s_ease-in-out_infinite] [animation-delay:-4s]">
          <div className="glass rounded-xl p-3 shadow-[0_34px_70px_-40px_rgba(0,0,0,1)]">
            <div className="flex items-center gap-1.5">
              <span className="grid h-4 w-4 place-items-center rounded-[5px] border border-neon/30 bg-neon/15 text-neon">
                <svg viewBox="0 0 24 24" className="h-2.5 w-2.5" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.8l1.8 4.7 4.7 1.8-4.7 1.8L12 15.8l-1.8-4.7L5.5 9.3l4.7-1.8L12 2.8Z" />
                </svg>
              </span>
              <span className="font-display text-[10px] font-semibold text-mist/90">AI Assistant</span>
              <span className="ml-auto h-1.5 w-1.5 rounded-full bg-electric" />
            </div>
            <div className="mt-2.5 space-y-1.5">
              <p className="w-fit rounded-lg rounded-bl-sm bg-white/[0.06] px-2 py-1 text-[9px] text-mist/75">
                Do you deliver?
              </p>
              <p className="ml-auto w-fit max-w-[92%] rounded-lg rounded-br-sm border border-neon/20 bg-neon/[0.12] px-2 py-1 text-[9px] leading-relaxed text-mist/85">
                Yes — within 5 km, until 9pm.
              </p>
            </div>
            <div className="mt-2.5 flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-black/30 px-2 py-1.5">
              <span className="text-[9px] text-muted/70">Ask anything…</span>
              <span className="ml-auto grid h-3.5 w-3.5 place-items-center rounded-full bg-gradient-to-br from-neon to-electric">
                <svg viewBox="0 0 24 24" className="h-2 w-2 text-ink" fill="currentColor" aria-hidden="true">
                  <path d="M3 20 21 12 3 4l4 8-4 8Z" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating tech chip */}
      <div className="absolute -bottom-6 right-2 sm:right-0">
        <div className="animate-[floatY_8s_ease-in-out_infinite] [animation-delay:-1.2s]">
          <div className="glass flex items-center gap-2 rounded-full px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-neon" />
            <span className="font-mono text-[9px] tracking-wide text-mist/80">React · Tailwind · AI</span>
          </div>
        </div>
      </div>
    </div>
  )
}
