<script setup>
import { RouterLink } from 'vue-router'
import { ArrowRight, ArrowUpRight } from '@lucide/vue'

defineProps({
  project: { type: Object, required: true },
  headingTag: { type: String, default: 'h2' },
})
</script>

<template>
  <article class="group relative grid gap-3 py-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10">
    <p class="text-sm leading-relaxed text-muted-foreground md:pt-0.5">
      <span class="font-medium tabular-nums text-foreground md:block">{{ project.year }}</span>
      <span aria-hidden="true" class="md:hidden"> · </span>
      {{ project.type }}<template v-if="project.domain"> · {{ project.domain }}</template>
    </p>

    <div class="space-y-3">
      <component :is="headingTag" class="text-lg font-semibold leading-snug text-foreground sm:text-xl">
        <RouterLink
          :to="{ name: 'project-detail', params: { id: project.id } }"
          class="underline-offset-4 outline-none group-hover:underline after:absolute after:inset-0 after:rounded-lg focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
        >
          {{ project.title }}
        </RouterLink>
      </component>

      <p class="max-w-[68ch] text-[15px] leading-relaxed text-muted-foreground">{{ project.summary }}</p>

      <p v-if="project.stack.length" class="max-w-[68ch] text-sm leading-relaxed text-foreground">
        <span class="sr-only">Stack: </span>{{ project.stack.join(' · ') }}
      </p>

      <div class="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm">
        <span aria-hidden="true" class="inline-flex items-center gap-1 font-medium text-foreground">
          Read case study
          <ArrowRight class="size-4 transition-transform duration-150 ease-snappy group-hover:translate-x-0.5" />
        </span>
        <a
          v-for="link in project.links"
          :key="link.href"
          :href="link.href"
          target="_blank"
          rel="noopener noreferrer"
          class="relative z-10 inline-flex items-center gap-1 rounded-sm text-muted-foreground underline-offset-4 outline-none hover:text-foreground hover:underline focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {{ link.label }}
          <ArrowUpRight aria-hidden="true" class="size-4" />
          <span class="sr-only">(opens in a new tab)</span>
        </a>
        <span v-if="!project.links.length && project.isPrivate" class="text-muted-foreground">Private codebase</span>
      </div>
    </div>
  </article>
</template>
