<template>
  <div class="relative py-6 overflow-hidden border-y border-ivory/[0.04] bg-surface/30">
    <div class="marquee-track flex whitespace-nowrap">
      <div class="marquee-content flex items-center gap-8 px-4" v-for="n in 2" :key="n" aria-hidden="n > 1">
        <template v-for="(item, i) in items" :key="i">
          <span class="font-display font-wonky text-lg md:text-xl text-ivory/60 tracking-tight">{{ item }}</span>
          <span class="text-tangerine text-lg">✦</span>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
const items = [
  'Owambe Ready',
  'Spray with Style',
  'Digital Naira Rain',
  'Celebrate Everywhere',
  'Lagos to London',
  'Party Mode On',
  'Zero Cash Stress',
  'Culture Meets Tech',
  'Your Wallet Your Way',
  'Make It Rain',
]
</script>

<style scoped>
.marquee-track {
  animation: marquee 40s linear infinite;
  width: max-content;
}

.marquee-content {
  min-width: 100%;
}

@keyframes marquee {
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
}

.marquee-track:hover {
  animation-play-state: paused;
}
</style>
