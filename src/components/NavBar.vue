<template>
  <nav
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
    :class="scrolled ? 'bg-deep/90 backdrop-blur-xl border-b border-gold/10' : 'bg-transparent'"
  >
    <div class="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-16 md:h-20">
      <a href="#" class="flex items-center gap-1 group">
        <span class="font-display text-2xl md:text-3xl font-semibold font-wonky text-ivory tracking-tight">
          Hèm
        </span>
        <span class="w-1.5 h-1.5 rounded-full bg-tangerine mt-1 group-hover:scale-150 transition-transform duration-300"></span>
      </a>

      <div class="hidden md:flex items-center gap-10">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="font-body text-sm text-muted hover:text-ivory transition-colors duration-300 tracking-wide uppercase"
        >
          {{ link.label }}
        </a>
      </div>

      <a
        href="#download"
        class="hidden md:inline-flex items-center gap-2 px-5 py-2.5 bg-tangerine/10 text-tangerine border border-tangerine/20 rounded-full text-sm font-medium hover:bg-tangerine hover:text-deep transition-all duration-400 tracking-wide"
      >
        Get the App
      </a>

      <button
        class="md:hidden flex flex-col gap-1.5 p-2"
        @click="mobileOpen = !mobileOpen"
        :aria-label="mobileOpen ? 'Close menu' : 'Open menu'"
      >
        <span
          class="block w-6 h-0.5 bg-ivory transition-all duration-300"
          :class="mobileOpen ? 'rotate-45 translate-y-2' : ''"
        ></span>
        <span
          class="block w-6 h-0.5 bg-ivory transition-all duration-300"
          :class="mobileOpen ? 'opacity-0' : ''"
        ></span>
        <span
          class="block w-6 h-0.5 bg-ivory transition-all duration-300"
          :class="mobileOpen ? '-rotate-45 -translate-y-2' : ''"
        ></span>
      </button>
    </div>

    <Transition name="slide-down">
      <div
        v-if="mobileOpen"
        class="md:hidden bg-deep/95 backdrop-blur-xl border-b border-gold/10 px-6 pb-6"
      >
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="block py-3 font-body text-muted hover:text-ivory transition-colors text-lg"
          @click="mobileOpen = false"
        >
          {{ link.label }}
        </a>
        <a
          href="#download"
          class="mt-3 inline-flex items-center gap-2 px-6 py-3 bg-tangerine text-deep rounded-full font-medium"
          @click="mobileOpen = false"
        >
          Get the App
        </a>
      </div>
    </Transition>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const scrolled = ref(false)
const mobileOpen = ref(false)

const links = [
  { label: 'How it Works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Culture', href: '#culture' },
]

function onScroll() {
  scrolled.value = window.scrollY > 40
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
}

.slide-down-enter-from,
.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}
</style>
