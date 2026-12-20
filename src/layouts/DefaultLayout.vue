<script setup>
import SiteHeader from '@/components/layout/SiteHeader.vue'
import SiteFooter from '@/components/layout/SiteFooter.vue'
import ThemeToggle from '@/components/layout/ThemeToggle.vue'
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:font-semibold focus:text-primary-foreground focus:outline-none"
    >
      Skip to content
    </a>

    <SiteHeader />

    <main
      id="main-content"
      tabindex="-1"
      class="mx-auto w-full max-w-7xl flex-1 px-4 pt-6 pb-12 focus:outline-none sm:px-6 sm:pt-8 md:pt-10 md:pb-16 lg:px-8"
    >
      <slot />
    </main>

    <SiteFooter />
    <ThemeToggle />
  </div>
</template>
