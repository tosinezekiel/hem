<template>
  <section class="relative py-28 md:py-36 overflow-hidden">
    <div class="absolute inset-0 ankara-pattern"></div>
    <div class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/15 to-transparent"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-6 md:px-10">
      <!-- Section header -->
      <div class="text-center mb-16 md:mb-24">
        <span class="reveal font-body text-xs tracking-[0.3em] uppercase text-gold mb-4 block">Testimonials</span>
        <h2 class="reveal delay-100 font-display font-wonky text-4xl md:text-5xl lg:text-6xl text-ivory tracking-tight">
          The People Have
          <span class="text-gradient-gold italic font-soft">Spoken</span>
        </h2>
      </div>

      <!-- Testimonials grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="(t, i) in testimonials"
          :key="i"
          class="reveal group"
          :class="[
            'delay-' + (i + 1) + '00',
            i === 0 ? 'lg:row-span-2' : '',
          ]"
        >
          <div
            class="h-full p-8 rounded-3xl border-glow backdrop-blur-sm transition-all duration-500"
            :class="i === 0 ? 'bg-gradient-to-br from-tangerine/[0.06] to-surface/60' : 'bg-surface/50 hover:bg-surface-light/50'"
          >
            <!-- Stars -->
            <div class="flex gap-1 mb-5">
              <svg v-for="s in 5" :key="s" class="w-4 h-4 text-gold" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
              </svg>
            </div>

            <!-- Quote -->
            <p class="font-body text-ivory/80 leading-relaxed mb-8" :class="i === 0 ? 'text-lg' : 'text-[15px]'">
              "{{ t.quote }}"
            </p>

            <!-- Author -->
            <div class="flex items-center gap-3 mt-auto">
              <div
                class="w-10 h-10 rounded-full flex items-center justify-center font-display font-wonky text-sm"
                :class="t.avatarClass"
              >
                {{ t.initials }}
              </div>
              <div>
                <div class="font-display font-wonky text-ivory text-sm">{{ t.name }}</div>
                <div class="font-body text-muted text-xs">{{ t.role }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const testimonials = [
  {
    quote: "Hèm completely changed our wedding reception. Guests from abroad were spraying us in real time. My aunt in Houston was crying tears of joy while tapping her screen. It felt like she was right there with us.",
    name: 'Adunni & Chidi',
    role: 'Newlyweds, Lagos',
    initials: 'AC',
    avatarClass: 'bg-tangerine/20 text-tangerine',
  },
  {
    quote: "As an event planner, this is a total game changer. No more messy cash counting at the end of the night. Everything is tracked, secure, and the leaderboard feature gets guests hyped up.",
    name: 'Folake Adeyemi',
    role: 'Event Planner',
    initials: 'FA',
    avatarClass: 'bg-gold/20 text-gold',
  },
  {
    quote: "I live in London but when my sister had her naming ceremony in Ibadan, I sprayed from my living room. Hèm made me feel like I was at the party.",
    name: 'Kemi Obaseki',
    role: 'Diaspora User, UK',
    initials: 'KO',
    avatarClass: 'bg-emerald/20 text-emerald',
  },
  {
    quote: "The interface is beautiful and the transactions are instant. No lag, no stress. Just pure vibes and digital confetti.",
    name: 'Tunde Bakare',
    role: 'Tech Enthusiast, Abuja',
    initials: 'TB',
    avatarClass: 'bg-tangerine/20 text-tangerine-light',
  },
  {
    quote: "We raised over ₦4 million in sprays at our company's anniversary party. The leaderboard made it a friendly competition. Pure genius.",
    name: 'Nneka Okafor',
    role: 'CEO, Events Co.',
    initials: 'NO',
    avatarClass: 'bg-gold/20 text-gold-light',
  },
]
</script>
