<template>
  <section id="features" class="relative py-28 md:py-36 overflow-hidden">
    <div class="absolute inset-0 ankara-pattern"></div>
    <div class="absolute top-1/3 right-0 w-[500px] h-[500px] bg-tangerine/[0.03] rounded-full blur-[180px]"></div>
    <div class="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald/[0.04] rounded-full blur-[150px]"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
      <!-- Section header -->
      <div class="text-center mb-20">
        <span class="reveal font-body text-xs tracking-[0.3em] uppercase text-tangerine mb-4 block">Built for Celebration</span>
        <h2 class="reveal delay-100 font-display font-wonky text-4xl md:text-5xl lg:text-6xl text-ivory tracking-tight">
          Everything You Need to
          <span class="text-gradient-tangerine">Spray</span>
        </h2>
      </div>

      <!-- Bento grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 auto-rows-[minmax(200px,auto)]">
        <!-- Feature 1: Large card spanning 2 cols -->
        <div class="reveal md:col-span-2 lg:col-span-2 lg:row-span-1 group">
          <div class="h-full p-8 lg:p-10 rounded-3xl bg-surface/60 border-glow backdrop-blur-sm relative overflow-hidden hover:bg-surface-light/60 transition-all duration-500">
            <div class="absolute top-0 right-0 w-48 h-48 bg-tangerine/[0.04] rounded-full blur-[80px] group-hover:bg-tangerine/[0.08] transition-all duration-700"></div>
            <div class="relative z-10">
              <div class="w-14 h-14 rounded-2xl bg-tangerine/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <svg class="w-7 h-7 text-tangerine" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                  <path d="M2 12l10 5 10-5"/>
                </svg>
              </div>
              <h3 class="font-display font-wonky text-2xl lg:text-3xl text-ivory mb-3">Real-Time Digital Spraying</h3>
              <p class="font-body text-muted leading-relaxed max-w-lg">
                Spray money to celebrants instantly during live events. See every note fly in real time with beautiful animations, just like the real thing but smoother.
              </p>
            </div>
          </div>
        </div>

        <!-- Feature 2 -->
        <div class="reveal delay-200 group">
          <div class="h-full p-8 rounded-3xl bg-surface/60 border-glow backdrop-blur-sm relative overflow-hidden hover:bg-surface-light/60 transition-all duration-500">
            <div class="absolute bottom-0 left-0 w-32 h-32 bg-gold/[0.05] rounded-full blur-[60px] group-hover:bg-gold/[0.1] transition-all duration-700"></div>
            <div class="relative z-10">
              <div class="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <svg class="w-7 h-7 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M12 6v12"/>
                  <path d="M15 9.5c0-1.38-1.34-2.5-3-2.5s-3 1.12-3 2.5 1.34 2.5 3 2.5 3 1.12 3 2.5-1.34 2.5-3 2.5"/>
                </svg>
              </div>
              <h3 class="font-display font-wonky text-xl text-ivory mb-3">Multi-Currency</h3>
              <p class="font-body text-muted text-sm leading-relaxed">
                Spray in Naira, Dollars, Pounds, or Euros. Perfect for diaspora celebrations and international guests.
              </p>
            </div>
          </div>
        </div>

        <!-- Feature 3 -->
        <div class="reveal delay-100 group">
          <div class="h-full p-8 rounded-3xl bg-surface/60 border-glow backdrop-blur-sm relative overflow-hidden hover:bg-surface-light/60 transition-all duration-500">
            <div class="absolute top-0 right-0 w-32 h-32 bg-emerald/[0.05] rounded-full blur-[60px] group-hover:bg-emerald/[0.1] transition-all duration-700"></div>
            <div class="relative z-10">
              <div class="w-14 h-14 rounded-2xl bg-emerald/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <svg class="w-7 h-7 text-emerald" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                  <circle cx="12" cy="16" r="1"/>
                </svg>
              </div>
              <h3 class="font-display font-wonky text-xl text-ivory mb-3">Bank-Grade Security</h3>
              <p class="font-body text-muted text-sm leading-relaxed">
                End-to-end encryption. Licensed and regulated. Your money and data are protected at every step.
              </p>
            </div>
          </div>
        </div>

        <!-- Feature 4 -->
        <div class="reveal delay-200 group">
          <div class="h-full p-8 rounded-3xl bg-surface/60 border-glow backdrop-blur-sm relative overflow-hidden hover:bg-surface-light/60 transition-all duration-500">
            <div class="absolute bottom-0 right-0 w-32 h-32 bg-tangerine/[0.05] rounded-full blur-[60px] group-hover:bg-tangerine/[0.1] transition-all duration-700"></div>
            <div class="relative z-10">
              <div class="w-14 h-14 rounded-2xl bg-tangerine/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                <svg class="w-7 h-7 text-tangerine" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <h3 class="font-display font-wonky text-xl text-ivory mb-3">Event Rooms</h3>
              <p class="font-body text-muted text-sm leading-relaxed">
                Create or join event rooms with unique codes. Hosts control the experience, guests spray with ease.
              </p>
            </div>
          </div>
        </div>

        <!-- Feature 5: Large card spanning 2 cols -->
        <div class="reveal delay-300 md:col-span-2 group">
          <div class="h-full p-8 lg:p-10 rounded-3xl bg-gradient-to-br from-surface/80 to-surface-light/40 border-glow backdrop-blur-sm relative overflow-hidden hover:from-surface-light/80 hover:to-surface/60 transition-all duration-500">
            <div class="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-gold/[0.04] rounded-full blur-[80px] group-hover:bg-gold/[0.08] transition-all duration-700"></div>
            <div class="relative z-10 flex flex-col md:flex-row gap-8 items-start">
              <div class="w-14 h-14 rounded-2xl bg-gold/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
                <svg class="w-7 h-7 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                </svg>
              </div>
              <div>
                <h3 class="font-display font-wonky text-2xl lg:text-3xl text-ivory mb-3">Live Spray Leaderboard</h3>
                <p class="font-body text-muted leading-relaxed max-w-lg">
                  Watch the celebration unfold with real-time leaderboards showing top sprayers.
                  Add a competitive spark to every owambe. Who sprayed the most? Track it all live.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
