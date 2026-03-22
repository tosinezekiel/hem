<template>
  <div class="relative min-h-screen bg-deep">
    <NavBar />
    <main>
      <HeroSection />
      <MarqueeTicker />
      <HowItWorks />
      <FeaturesGrid />
      <CultureSection />
      <TestimonialsSection />
      <DownloadCTA />
    </main>
    <FooterSection />
  </div>
</template>

<script setup>
import { useScrollReveal } from './composables/useScrollReveal'
import NavBar from './components/NavBar.vue'
import HeroSection from './components/HeroSection.vue'
import MarqueeTicker from './components/MarqueeTicker.vue'
import HowItWorks from './components/HowItWorks.vue'
import FeaturesGrid from './components/FeaturesGrid.vue'
import CultureSection from './components/CultureSection.vue'
import TestimonialsSection from './components/TestimonialsSection.vue'
import DownloadCTA from './components/DownloadCTA.vue'
import FooterSection from './components/FooterSection.vue'

useScrollReveal()
</script>
