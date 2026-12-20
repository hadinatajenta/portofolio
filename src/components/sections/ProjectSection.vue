<script setup>
import { RouterLink } from 'vue-router'
import { ArrowRight } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import ProjectRow from '@/components/projects/ProjectRow.vue'
import { useProjectsData } from '@/composables/useProjectsData'

const { featuredProjects } = useProjectsData()
</script>

<template>
  <section id="projects" aria-labelledby="projects-title" class="space-y-8 py-12 sm:py-16">
    <div class="space-y-3">
      <h2 id="projects-title" class="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Selected projects</h2>
      <p class="max-w-[62ch] text-base leading-relaxed text-muted-foreground">
        Services and systems I have built, with the architecture and trade-offs behind each one.
      </p>
    </div>

    <ol class="divide-y border-y">
      <li v-for="project in featuredProjects" :key="project.id">
        <ProjectRow :project="project" heading-tag="h3" />
      </li>
    </ol>

    <Button as-child variant="outline" size="lg" class="h-11 px-5">
      <RouterLink to="/projects">
        All projects
        <ArrowRight aria-hidden="true" />
      </RouterLink>
    </Button>
  </section>
</template>
