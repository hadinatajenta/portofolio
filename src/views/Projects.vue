<script setup>
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import ProjectRow from '@/components/projects/ProjectRow.vue'
import { useProjectsData } from '@/composables/useProjectsData'
import { usePageMeta } from '@/composables/usePageMeta'

const { projects } = useProjectsData()

usePageMeta({
  title: 'Projects — Hadinata Jenta',
  description:
    'Projects by Hadinata Jenta: payment and merchant microservices, an IAM service, a news portal and web platforms built with Go, Laravel and Vue.',
  path: '/projects',
})
</script>

<template>
  <DefaultLayout>
    <div class="mx-auto max-w-5xl space-y-12 py-4 sm:py-8">
      <header class="space-y-5">
        <h1 class="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Projects</h1>
        <p class="max-w-[62ch] text-lg leading-relaxed text-muted-foreground">
          Systems I have built at work and on my own, newest first. Each case study covers what was built, my part in it,
          and the trade-offs.
        </p>
      </header>

      <ol class="divide-y border-y">
        <li v-for="project in projects" :key="project.id">
          <ProjectRow :project="project" />
        </li>
      </ol>
    </div>
  </DefaultLayout>
</template>
