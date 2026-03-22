<template>
  <section id="culture" class="relative py-28 md:py-40 overflow-hidden">
    <!-- Atmospheric background -->
    <div class="absolute inset-0">
      <div class="absolute inset-0 ankara-pattern"></div>
      <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald/20 to-transparent"></div>
      <div class="absolute inset-0 bg-gradient-to-b from-deep via-surface/30 to-deep"></div>
    </div>

    <!-- Decorative elements -->
    <div class="absolute top-20 left-[5%] w-40 h-40 border border-gold/[0.06] rounded-full animate-spin-slow"></div>
    <div class="absolute bottom-20 right-[8%] w-20 h-20 border border-emerald/[0.08] rotate-12 animate-float-slow"></div>

    <!-- Scattered Naira symbols -->
    <span class="naira-float text-6xl animate-float-slow" style="top: 20%; left: 8%; opacity: 0.04;">₦</span>
    <span class="naira-float text-4xl animate-float-medium" style="top: 60%; right: 12%; opacity: 0.05;">₦</span>
    <span class="naira-float text-8xl animate-float-slow" style="bottom: 15%; left: 50%; opacity: 0.03;">₦</span>

    <div class="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
      <div class="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <!-- Left: Cultural story -->
        <div>
          <span class="reveal font-body text-xs tracking-[0.3em] uppercase text-gold mb-6 block">Our Roots</span>
          <h2 class="reveal delay-100 font-display font-wonky text-4xl md:text-5xl lg:text-6xl text-ivory tracking-tight leading-[1.05] mb-8">
            A Tradition as Old as
            <span class="text-gradient-gold italic font-soft">Celebration</span>
            Itself
          </h2>
          <div class="space-y-6">
            <p class="reveal delay-200 font-body text-muted leading-relaxed text-lg">
              In Nigerian culture, spraying money is more than generosity. It's an art form.
              At owambes, weddings, and naming ceremonies, the act of placing naira notes on
              a celebrant is a statement of love, respect, and shared joy.
            </p>
            <p class="reveal delay-300 font-body text-muted leading-relaxed text-lg">
              Hèm was born from this beautiful tradition. We didn't set out to replace the
              experience, we set out to extend it. So whether you're at the party or watching
              from Lagos, London, or New York, you can still make it rain.
            </p>
          </div>

          <!-- Cultural values -->
          <div class="reveal delay-400 grid grid-cols-2 gap-6 mt-12">
            <div v-for="value in values" :key="value.label" class="flex items-start gap-3">
              <div class="w-2 h-2 rounded-full mt-2 shrink-0" :class="value.dotClass"></div>
              <div>
                <div class="font-display font-wonky text-ivory text-lg">{{ value.label }}</div>
                <div class="font-body text-muted text-sm mt-0.5">{{ value.sub }}</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Visual element -->
        <div class="reveal delay-200 relative">
          <div class="relative aspect-[4/5] rounded-3xl overflow-hidden">
            <!-- Abstract pattern representing celebration -->
            <div class="absolute inset-0 bg-gradient-to-br from-surface-light to-surface">
              <!-- Layered geometric patterns inspired by Ankara -->
              <div class="absolute inset-0 opacity-60">
                <!-- Concentric rings -->
                <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%]">
                  <div class="absolute inset-[5%] border-2 border-tangerine/10 rounded-full animate-spin-slow"></div>
                  <div class="absolute inset-[15%] border border-gold/15 rounded-full animate-spin-slow" style="animation-direction: reverse; animation-duration: 40s;"></div>
                  <div class="absolute inset-[25%] border-2 border-emerald/10 rounded-full animate-spin-slow" style="animation-duration: 50s;"></div>
                  <div class="absolute inset-[35%] border border-tangerine/8 rounded-full animate-spin-slow" style="animation-direction: reverse; animation-duration: 35s;"></div>
                </div>

                <!-- Radial dots -->
                <div class="absolute top-[20%] left-[30%] w-4 h-4 bg-tangerine/30 rounded-full animate-pulse-glow"></div>
                <div class="absolute top-[40%] right-[25%] w-3 h-3 bg-gold/40 rounded-full animate-pulse-glow" style="animation-delay: 1s;"></div>
                <div class="absolute bottom-[30%] left-[40%] w-5 h-5 bg-emerald/25 rounded-full animate-pulse-glow" style="animation-delay: 2s;"></div>
                <div class="absolute bottom-[50%] right-[35%] w-2 h-2 bg-tangerine/40 rounded-full animate-pulse-glow" style="animation-delay: 0.5s;"></div>
              </div>

              <!-- Central Naira symbol -->
              <div class="absolute inset-0 flex items-center justify-center">
                <span class="font-display text-[180px] md:text-[220px] text-gold/[0.08] font-wonky animate-float-slow select-none">₦</span>
              </div>

              <!-- Atmospheric gradients -->
              <div class="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80"></div>
              <div class="absolute inset-0 bg-gradient-to-br from-tangerine/[0.03] via-transparent to-emerald/[0.03]"></div>
            </div>

            <!-- Quote overlay -->
            <div class="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-surface/95 via-surface/70 to-transparent pt-20">
              <blockquote class="font-display italic text-xl md:text-2xl text-ivory/90 font-soft leading-snug">
                "When you spray someone, you're saying: I see you, I celebrate you, I'm with you."
              </blockquote>
              <p class="font-body text-muted text-sm mt-3">The Spirit of Owambe</p>
            </div>
          </div>

          <!-- Floating accent card -->
          <div class="absolute -bottom-6 -left-6 bg-surface border border-gold/15 rounded-2xl p-5 shadow-2xl animate-float-medium">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-tangerine/15 flex items-center justify-center">
                <span class="text-lg">🎊</span>
              </div>
              <div>
                <div class="font-display text-ivory text-sm font-wonky">12,400+ Events</div>
                <div class="font-body text-muted text-xs">Powered by Hèm</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const values = [
  { label: 'Community', sub: 'Built for togetherness', dotClass: 'bg-tangerine' },
  { label: 'Tradition', sub: 'Honouring our culture', dotClass: 'bg-gold' },
  { label: 'Security', sub: 'Trust at every step', dotClass: 'bg-emerald' },
  { label: 'Joy', sub: 'Celebration amplified', dotClass: 'bg-tangerine-light' },
]
</script>
