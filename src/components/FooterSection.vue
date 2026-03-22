<template>
  <footer class="relative border-t border-ivory/[0.06] bg-deep">
    <div class="max-w-7xl mx-auto px-6 md:px-10 py-16 md:py-20">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
        <!-- Brand column -->
        <div class="md:col-span-1">
          <a href="#" class="inline-flex items-center gap-1 group mb-4">
            <span class="font-display text-3xl font-semibold font-wonky text-ivory tracking-tight">Hèm</span>
            <span class="w-1.5 h-1.5 rounded-full bg-tangerine mt-1 group-hover:scale-150 transition-transform duration-300"></span>
          </a>
          <p class="font-body text-muted text-sm leading-relaxed mt-3 max-w-xs">
            Transforming the art of money spraying into a seamless digital celebration.
          </p>
          <!-- Social links -->
          <div class="flex gap-3 mt-6">
            <a
              v-for="social in socials"
              :key="social.label"
              :href="social.href"
              class="w-9 h-9 rounded-full border border-ivory/10 flex items-center justify-center text-muted hover:text-ivory hover:border-tangerine/30 hover:bg-tangerine/[0.05] transition-all duration-300"
              :aria-label="social.label"
            >
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" v-html="social.icon"></svg>
            </a>
          </div>
        </div>

        <!-- Product links -->
        <div>
          <h4 class="font-display font-wonky text-ivory text-sm tracking-wide mb-5">Product</h4>
          <ul class="space-y-3">
            <li v-for="link in productLinks" :key="link.label">
              <a :href="link.href" class="font-body text-sm text-muted hover:text-ivory transition-colors duration-300">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Company links -->
        <div>
          <h4 class="font-display font-wonky text-ivory text-sm tracking-wide mb-5">Company</h4>
          <ul class="space-y-3">
            <li v-for="link in companyLinks" :key="link.label">
              <a :href="link.href" class="font-body text-sm text-muted hover:text-ivory transition-colors duration-300">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>

        <!-- Legal links -->
        <div>
          <h4 class="font-display font-wonky text-ivory text-sm tracking-wide mb-5">Legal</h4>
          <ul class="space-y-3">
            <li v-for="link in legalLinks" :key="link.label">
              <a :href="link.href" class="font-body text-sm text-muted hover:text-ivory transition-colors duration-300">
                {{ link.label }}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom bar -->
      <div class="mt-16 pt-8 border-t border-ivory/[0.06] flex flex-col md:flex-row items-center justify-between gap-4">
        <p class="font-body text-xs text-muted-dark">
          &copy; {{ new Date().getFullYear() }} Hèm. All rights reserved.
        </p>
        <p class="font-body text-xs text-muted-dark">
          Made with
          <span class="text-tangerine">&#9829;</span>
          for the culture.
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
const socials = [
  {
    label: 'Twitter',
    href: '#',
    icon: '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>',
  },
  {
    label: 'Instagram',
    href: '#',
    icon: '<rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.5"/>',
  },
  {
    label: 'TikTok',
    href: '#',
    icon: '<path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/>',
  },
]

const productLinks = [
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#' },
  { label: 'FAQ', href: '#' },
]

const companyLinks = [
  { label: 'About Us', href: '#' },
  { label: 'Blog', href: '#' },
  { label: 'Careers', href: '#' },
  { label: 'Contact', href: '#' },
]

const legalLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Cookie Policy', href: '#' },
]
</script>
