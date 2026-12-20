<script setup>
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { ArrowLeft } from '@lucide/vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import ProjectCaseStudy from '@/components/projects/ProjectCaseStudy.vue'
import { Button } from '@/components/ui/button'
import { useProjectsData } from '@/composables/useProjectsData'
import { usePageMeta } from '@/composables/usePageMeta'

const route = useRoute()
const { getProjectById, getNextProject } = useProjectsData()

const project = computed(() => getProjectById(route.params.id))
const nextProject = computed(() => (project.value ? getNextProject(project.value.id) : null))

usePageMeta({
  title: () => (project.value ? `${project.value.title} — Hadinata Jenta` : 'Project not found — Hadinata Jenta'),
  description: () => project.value?.summary ?? 'This project does not exist on hadinata.me.',
  path: () => `/projects/${route.params.id}`,
  type: 'article',
  noindex: () => !project.value,
  schema: () =>
    project.value && {
      '@context': 'https://schema.org',
      '@type': 'CreativeWork',
      name: project.value.title,
      description: project.value.summary,
      url: `https://hadinata.me/projects/${project.value.id}`,
      author: { '@id': 'https://hadinata.me/#person' },
      keywords: project.value.stack.join(', ') || undefined,
    },
})
</script>

<template>
  <DefaultLayout>
    <ProjectCaseStudy v-if="project" :key="project.id" :project="project" :next-project="nextProject" />

    <div v-else class="mx-auto max-w-xl space-y-6 py-16 text-center">
      <h1 class="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Project not found</h1>
      <p class="text-base leading-relaxed text-muted-foreground">There is no project at this address. It may have been renamed or removed.</p>
      <Button as-child variant="outline" size="lg" class="h-11 px-5">
        <RouterLink to="/projects">
          <ArrowLeft aria-hidden="true" />
          All projects
        </RouterLink>
      </Button>
    </div>
  </DefaultLayout>
</template>
