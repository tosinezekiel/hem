<template>
  <section id="download" class="relative py-28 md:py-40 overflow-hidden">
    <!-- Intense background treatment -->
    <div class="absolute inset-0">
      <div class="absolute inset-0 bg-gradient-to-b from-deep via-surface/40 to-deep"></div>
      <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-tangerine/25 to-transparent"></div>
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-tangerine/[0.03] rounded-full blur-[200px]"></div>
      <div class="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-emerald/[0.04] rounded-full blur-[150px]"></div>
    </div>

    <!-- Drifting Naira symbols -->
    <span class="naira-float text-5xl animate-drift-left" style="top: 20%;">₦</span>
    <span class="naira-float text-4xl animate-drift-right" style="top: 50%;">₦</span>
    <span class="naira-float text-6xl animate-drift-left" style="top: 70%; animation-delay: 6s;">₦</span>
    <span class="naira-float text-3xl animate-drift-right" style="top: 35%; animation-delay: 10s;">₦</span>

    <div class="relative z-10 max-w-4xl mx-auto px-6 md:px-10 text-center">
      <!-- Eyebrow -->
      <div class="reveal inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-tangerine/20 bg-tangerine/[0.06] mb-8">
        <span class="w-1.5 h-1.5 rounded-full bg-tangerine animate-pulse"></span>
        <span class="font-body text-xs tracking-[0.2em] uppercase text-tangerine">Available Now</span>
      </div>

      <!-- Heading -->
      <h2 class="reveal delay-100 font-display font-wonky text-4xl md:text-6xl lg:text-7xl text-ivory tracking-tight leading-[0.95] mb-6">
        Ready to Make
        <br/>
        <span class="text-gradient-tangerine">Every Party Epic?</span>
      </h2>

      <p class="reveal delay-200 font-body text-muted text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12">
        Join thousands of Nigerians who are already transforming how they celebrate.
        Download Hèm and bring the tradition to life, wherever you are.
      </p>

      <!-- Download buttons -->
      <div class="reveal delay-300 flex flex-col sm:flex-row gap-4 justify-center">
        <!-- App Store -->
        <a
          href="#"
          class="group inline-flex items-center gap-4 px-8 py-4 bg-ivory text-deep rounded-2xl hover:bg-white transition-all duration-300 hover:shadow-[0_0_60px_rgba(253,246,236,0.1)] hover:-translate-y-1"
        >
          <svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
          </svg>
          <div class="text-left">
            <div class="text-[10px] font-body uppercase tracking-wider opacity-60">Download on the</div>
            <div class="font-display font-wonky text-lg -mt-0.5">App Store</div>
          </div>
        </a>

        <!-- Play Store -->
        <a
          href="#"
          class="group inline-flex items-center gap-4 px-8 py-4 bg-surface border border-ivory/10 text-ivory rounded-2xl hover:border-ivory/25 hover:bg-surface-light transition-all duration-300 hover:-translate-y-1"
        >
          <svg class="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3.609 1.814L13.792 12 3.609 22.186a.996.996 0 0 1-.609-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.199l2.302 2.302a1 1 0 0 1 0 1.38l-2.302 2.302L15.396 12l2.302-2.492zM5.864 2.658L16.8 8.991l-2.302 2.302L5.864 2.658z"/>
          </svg>
          <div class="text-left">
            <div class="text-[10px] font-body uppercase tracking-wider opacity-60">Get it on</div>
            <div class="font-display font-wonky text-lg -mt-0.5">Google Play</div>
          </div>
        </a>
      </div>

      <!-- Trust signals -->
      <div class="reveal delay-400 flex flex-wrap items-center justify-center gap-8 mt-16 pt-10 border-t border-ivory/[0.06]">
        <div class="flex items-center gap-2">
          <svg class="w-4 h-4 text-emerald" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          <span class="font-body text-sm text-muted">Bank Grade Security</span>
        </div>
        <div class="flex items-center gap-2">
          <svg class="w-4 h-4 text-gold" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
          </svg>
          <span class="font-body text-sm text-muted">4.8 Star Rating</span>
        </div>
        <div class="flex items-center gap-2">
          <svg class="w-4 h-4 text-tangerine" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
          </svg>
          <span class="font-body text-sm text-muted">50K+ Users</span>
        </div>
      </div>
    </div>
  </section>
</template>
