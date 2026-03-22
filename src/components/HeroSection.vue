<template>
  <section class="relative min-h-screen flex items-center overflow-hidden">
    <!-- Atmospheric background layers -->
    <div class="absolute inset-0 ankara-pattern"></div>
    <div class="absolute inset-0 geo-grid opacity-40"></div>

    <!-- Radial glow accents -->
    <div class="absolute top-1/4 -left-32 w-[500px] h-[500px] bg-tangerine/[0.04] rounded-full blur-[120px]"></div>
    <div class="absolute bottom-1/4 -right-32 w-[600px] h-[600px] bg-emerald/[0.06] rounded-full blur-[150px]"></div>
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold/[0.02] rounded-full blur-[200px]"></div>

    <!-- Floating Naira symbols -->
    <span
      v-for="n in nairaSymbols"
      :key="n.id"
      class="naira-float"
      :style="{
        fontSize: n.size + 'px',
        top: n.top + '%',
        left: n.left + '%',
        animationDelay: n.delay + 's',
        opacity: n.opacity,
      }"
      :class="n.animation"
    >₦</span>

    <!-- Decorative geometric shapes -->
    <div class="absolute top-20 right-[15%] w-24 h-24 border border-gold/10 rounded-full animate-spin-slow"></div>
    <div class="absolute bottom-32 left-[10%] w-16 h-16 border border-tangerine/10 rotate-45 animate-float-medium"></div>
    <div class="absolute top-[40%] right-[8%] w-3 h-3 bg-emerald/30 rounded-full animate-pulse-glow"></div>
    <div class="absolute bottom-[20%] right-[25%] w-2 h-2 bg-tangerine/40 rounded-full animate-pulse-glow" style="animation-delay: 1.5s"></div>

    <!-- Main content -->
    <div class="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-28 pb-20 md:pt-0 md:pb-0">
      <div class="max-w-4xl">
        <!-- Headline -->
        <h1 class="font-display font-wonky leading-[0.92] tracking-tight mb-8">
          <span
            class="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-ivory opacity-0 animate-fade-up"
            style="animation-delay: 0.35s; animation-fill-mode: forwards"
          >Make It Rain,</span>
          <span
            class="block text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-gradient-tangerine opacity-0 animate-fade-up mt-2"
            style="animation-delay: 0.5s; animation-fill-mode: forwards"
          >Digitally.</span>
        </h1>

        <!-- Subheadline -->
        <p
          class="font-body text-lg md:text-xl text-muted max-w-xl leading-relaxed mb-12 opacity-0 animate-fade-up"
          style="animation-delay: 0.65s; animation-fill-mode: forwards"
        >
          Hèm transforms the beloved tradition of money spraying into a seamless,
          secure digital experience. Celebrate every moment, from owambes to weddings,
          with the tap of a finger.
        </p>

        <!-- CTA buttons -->
        <div
          class="flex flex-wrap gap-4 opacity-0 animate-fade-up"
          style="animation-delay: 0.8s; animation-fill-mode: forwards"
        >
          <a
            href="#download"
            class="group inline-flex items-center gap-3 px-8 py-4 bg-tangerine text-deep font-body font-semibold rounded-2xl hover:bg-tangerine-light transition-all duration-300 hover:shadow-[0_0_40px_rgba(255,107,44,0.3)] hover:-translate-y-0.5"
          >
            <svg class="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
            Download Hèm
          </a>
          <a
            href="#how-it-works"
            class="inline-flex items-center gap-3 px-8 py-4 border border-ivory/15 text-ivory font-body font-medium rounded-2xl hover:border-ivory/30 hover:bg-ivory/[0.03] transition-all duration-300"
          >
            See How It Works
            <svg class="w-4 h-4 group-hover:translate-x-1 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"/>
              <polyline points="12 5 19 12 12 19"/>
            </svg>
          </a>
        </div>

        <!-- Stats row -->
        <div
          class="flex flex-wrap gap-12 mt-16 pt-10 border-t border-ivory/[0.06] opacity-0 animate-fade-up"
          style="animation-delay: 1s; animation-fill-mode: forwards"
        >
          <div v-for="stat in stats" :key="stat.label">
            <div class="font-display text-3xl md:text-4xl font-semibold font-wonky text-ivory">{{ stat.value }}</div>
            <div class="font-body text-sm text-muted mt-1 tracking-wide">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom fade -->
    <div class="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-deep to-transparent"></div>
  </section>
</template>

<script setup>
const nairaSymbols = [
  { id: 1, size: 72, top: 15, left: 75, delay: 0, opacity: 0.08, animation: 'animate-float-slow' },
  { id: 2, size: 48, top: 60, left: 85, delay: 3, opacity: 0.06, animation: 'animate-float-medium' },
  { id: 3, size: 96, top: 30, left: 65, delay: 6, opacity: 0.05, animation: 'animate-float-slow' },
  { id: 4, size: 36, top: 80, left: 70, delay: 2, opacity: 0.07, animation: 'animate-float-fast' },
  { id: 5, size: 56, top: 10, left: 55, delay: 8, opacity: 0.04, animation: 'animate-float-medium' },
  { id: 6, size: 40, top: 50, left: 90, delay: 5, opacity: 0.06, animation: 'animate-float-fast' },
  { id: 7, size: 64, top: 70, left: 60, delay: 10, opacity: 0.05, animation: 'animate-float-slow' },
  { id: 8, size: 28, top: 25, left: 92, delay: 4, opacity: 0.08, animation: 'animate-float-medium' },
]

const stats = [
  { value: '50K+', label: 'Active Users' },
  { value: '₦2.4B', label: 'Sprayed Digitally' },
  { value: '12K+', label: 'Events Powered' },
]
</script>
