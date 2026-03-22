<template>
  <section id="how-it-works" class="relative py-28 md:py-36 overflow-hidden">
    <!-- Background treatment -->
    <div class="absolute inset-0 ankara-pattern"></div>
    <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/20 to-transparent"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
      <!-- Section header -->
      <div class="text-center mb-20 md:mb-28">
        <span class="reveal font-body text-xs tracking-[0.3em] uppercase text-emerald mb-4 block">Simple Process</span>
        <h2 class="reveal delay-100 font-display font-wonky text-4xl md:text-5xl lg:text-6xl text-ivory tracking-tight">
          Three Taps to
          <span class="text-gradient-gold">Spray</span>
        </h2>
      </div>

      <!-- Steps -->
      <div class="grid md:grid-cols-3 gap-8 lg:gap-12">
        <div
          v-for="(step, i) in steps"
          :key="step.number"
          class="reveal group relative"
          :class="'delay-' + (i + 2) + '00'"
        >
          <!-- Connector line (between cards) -->
          <div
            v-if="i < steps.length - 1"
            class="hidden md:block absolute top-16 -right-6 lg:-right-8 w-12 lg:w-16 h-px bg-gradient-to-r from-gold/30 to-transparent"
          ></div>

          <div class="relative p-8 lg:p-10 rounded-3xl bg-surface/60 border-glow backdrop-blur-sm hover:bg-surface-light/60 transition-all duration-500">
            <!-- Step number -->
            <div class="flex items-center gap-4 mb-6">
              <div
                class="w-12 h-12 rounded-2xl flex items-center justify-center font-display text-xl font-semibold transition-all duration-500"
                :class="step.accentClass"
              >
                {{ step.number }}
              </div>
              <div class="h-px flex-1 bg-gradient-to-r from-ivory/10 to-transparent"></div>
            </div>

            <!-- Icon area -->
            <div
              class="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:scale-110"
              :class="step.iconBg"
            >
              <span class="text-3xl">{{ step.icon }}</span>
            </div>

            <h3 class="font-display font-wonky text-2xl text-ivory mb-3 tracking-tight">{{ step.title }}</h3>
            <p class="font-body text-muted leading-relaxed text-[15px]">{{ step.description }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const steps = [
  {
    number: '01',
    icon: '📱',
    title: 'Create Your Wallet',
    description: 'Sign up in seconds. Quick KYC verification gets you a secure digital wallet ready for action.',
    accentClass: 'bg-tangerine/10 text-tangerine',
    iconBg: 'bg-tangerine/[0.08]',
  },
  {
    number: '02',
    icon: '💰',
    title: 'Fund & Prepare',
    description: 'Load your wallet via bank transfer or card. Choose your spray denominations, from ₦200 to ₦1,000 notes.',
    accentClass: 'bg-gold/10 text-gold',
    iconBg: 'bg-gold/[0.08]',
  },
  {
    number: '03',
    icon: '🎉',
    title: 'Spray at Events',
    description: 'Join any Hèm-powered event and spray money to celebrants with flair. Watch the party come alive digitally.',
    accentClass: 'bg-emerald/10 text-emerald',
    iconBg: 'bg-emerald/[0.08]',
  },
]
</script>
