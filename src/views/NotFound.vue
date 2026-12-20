<template>
  <DefaultLayout>
    <div class="py-12 sm:py-20 lg:py-24 max-w-3xl mx-auto text-center space-y-8 sm:space-y-10">

      <!-- Status Indicator Pill -->
      <div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-muted border border-border text-xs font-mono font-medium text-muted-foreground">
        <span class="relative flex h-2 w-2">
          <span class="relative inline-flex rounded-full h-2 w-2 bg-destructive"></span>
        </span>
        HTTP 404 · Route Unresolved
      </div>

      <!-- Heading -->
      <div class="space-y-3">
        <p class="text-7xl sm:text-8xl lg:text-9xl font-bold text-foreground tracking-tight leading-none select-none">
          404<span class="text-muted-foreground animate-pulse">_</span>
        </p>
        <h1 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground tracking-tight">
          Route Not Found
        </h1>
        <p class="text-sm sm:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed">
          The requested path could not be resolved by the system router. It may have been moved, renamed, or never existed in the service registry.
        </p>
      </div>

      <!-- Minimal Diagnostic Terminal Card -->
      <div class="text-left rounded-2xl border-2 border-border bg-card p-4 sm:p-6 font-mono text-xs sm:text-sm text-muted-foreground shadow-sm max-w-xl mx-auto space-y-3">
        <div class="flex items-center justify-between pb-3 border-b border-border text-xs text-muted-foreground">
          <div class="flex items-center gap-2">
            <span class="h-2.5 w-2.5 rounded-full bg-border"></span>
            <span class="h-2.5 w-2.5 rounded-full bg-border"></span>
            <span class="h-2.5 w-2.5 rounded-full bg-border"></span>
            <span class="ml-2 font-medium">dispatcher.log</span>
          </div>
          <span class="text-[10px] uppercase tracking-wider font-semibold text-muted-foreground">GET</span>
        </div>
        <div class="space-y-1.5 font-mono">
          <p class="text-foreground break-all">
            <span class="text-muted-foreground">$</span> resolve_path --url="{{ currentRoutePath }}"
          </p>
          <p class="text-destructive font-medium">
            [error] status: 404 Not Found (no matching route handler)
          </p>
          <p class="text-muted-foreground text-[11px] sm:text-xs">
            fallback: redirect traffic to healthy endpoints
          </p>
        </div>
      </div>

      <!-- Action CTAs -->
      <div class="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Button as-child size="lg" class="h-11 px-5">
          <RouterLink to="/">Return to Home</RouterLink>
        </Button>
        <router-link
          to="/projects"
          class="inline-flex items-center gap-2 rounded-lg border-2 border-foreground px-5 sm:px-6 py-2.5 sm:py-3 text-sm font-semibold text-foreground transition hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          View Projects
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H7" />
          </svg>
        </router-link>
        <router-link
          to="/contact"
          class="inline-flex items-center gap-2 rounded-lg border-2 border-border px-5 sm:px-6 py-2.5 sm:py-3 text-sm font-semibold text-muted-foreground transition hover:border-foreground hover:text-foreground hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Contact Me
        </router-link>
      </div>

      <!-- Quick Navigation Shortcuts -->
      <div class="pt-8 border-t border-border max-w-lg mx-auto">
        <p class="text-xs uppercase tracking-widest font-semibold text-muted-foreground mb-3">
          Available Sections
        </p>
        <div class="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm font-medium text-muted-foreground">
          <router-link to="/" class="hover:text-foreground transition-colors">/home</router-link>
          <span class="text-border">•</span>
          <router-link to="/projects" class="hover:text-foreground transition-colors">/projects</router-link>
          <span class="text-border">•</span>
          <router-link to="/experience" class="hover:text-foreground transition-colors">/experience</router-link>
          <span class="text-border">•</span>
          <router-link to="/contact" class="hover:text-foreground transition-colors">/contact</router-link>
        </div>
      </div>

    </div>
  </DefaultLayout>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { usePageMeta } from '@/composables/usePageMeta'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { Button } from '@/components/ui/button'

const route = useRoute()
const currentRoutePath = computed(() => route?.fullPath || '/unknown-path')

usePageMeta({
  title: 'Page not found — Hadinata Jenta',
  description: 'This page does not exist on the Hadinata Jenta portfolio.',
  path: () => route.path,
  noindex: true,
})
</script>
