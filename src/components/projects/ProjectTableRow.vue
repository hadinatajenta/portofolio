<template>
  <tr
    class="group border-b border-border hover:bg-accent transition-colors"
  >
    <!-- Project info -->
    <td class="px-5 py-4 align-top w-[35%]">
      <div class="space-y-1.5">
        <RouterLink
          :to="{ name: 'project-detail', params: { id: project.id } }"
          class="text-sm font-bold text-foreground hover:text-muted-foreground focus:outline-none focus-visible:underline transition-colors block"
        >
          {{ project.title }}
        </RouterLink>
        <p class="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {{ project.shortDescription }}
        </p>
        <div class="flex items-center gap-2 text-[10px] uppercase tracking-wide text-muted-foreground pt-1">
          <span class="h-1.5 w-1.5 rounded-full flex-shrink-0" :class="project.isPrivate ? 'bg-muted-foreground/50' : 'bg-foreground'"></span>
          <span class="font-semibold">{{ project.type }}</span>
        </div>
      </div>
    </td>

    <!-- Stack -->
    <td class="px-5 py-4 align-top hidden md:table-cell">
      <div class="flex flex-wrap gap-1">
        <span
          v-for="tech in project.stack.slice(0, 3)"
          :key="tech"
          class="rounded-full bg-card px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground border border-border"
        >
          {{ tech }}
        </span>
        <span
          v-if="project.stack.length > 3"
          class="rounded-full bg-card px-2 py-0.5 text-[10px] font-semibold text-muted-foreground border border-border"
        >
          +{{ project.stack.length - 3 }}
        </span>
      </div>
    </td>

    <!-- Artifacts -->
    <td class="px-5 py-4 align-top hidden lg:table-cell text-xs text-muted-foreground">
      {{ artifactSummary }}
    </td>

    <!-- Status -->
    <td class="px-5 py-4 align-top">
      <span class="text-[10px] font-bold uppercase tracking-wider" :class="statusColor">
        {{ project.status }}
      </span>
    </td>

    <!-- Year -->
    <td class="px-5 py-4 align-top text-right text-xs font-medium text-muted-foreground">
      {{ project.year }}
    </td>

    <!-- Arrow -->
    <td class="px-5 py-4 align-middle text-right">
      <RouterLink
        :to="{ name: 'project-detail', params: { id: project.id } }"
        :aria-label="`View details for ${project.title}`"
        class="inline-flex items-center justify-center p-1 rounded hover:bg-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <svg class="inline-block h-4 w-4 text-border group-hover:text-foreground transition-colors group-hover:translate-x-0.5 transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </RouterLink>
    </td>
  </tr>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { getArtifactSummary } from '@/composables/useProjectsData'

const props = defineProps({
  project: { type: Object, required: true }
})

const artifactSummary = computed(() => getArtifactSummary(props.project))

const statusColor = computed(() => {
  const s = props.project.status
  if (s === 'In production' || s === 'Live') return 'text-foreground'
  if (s === 'Launched') return 'text-foreground'
  if (s === 'Completed') return 'text-muted-foreground'
  return 'text-muted-foreground'
})
</script>
