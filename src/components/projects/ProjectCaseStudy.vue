<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { ArrowLeft, ArrowRight, ArrowUpRight } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import ProjectDiagram from '@/components/projects/ProjectDiagram.vue'

const props = defineProps({
  project: { type: Object, required: true },
  nextProject: { type: Object, default: null },
})

const meta = computed(() => [props.project.type, props.project.domain, props.project.status].filter(Boolean))
const rowClass = 'grid gap-3 py-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10'
const labelClass = 'text-base font-semibold text-foreground md:pt-0.5'
const textClass = 'max-w-[68ch] text-base leading-relaxed text-muted-foreground'
</script>

<template>
  <article class="mx-auto max-w-5xl space-y-12 py-4 sm:py-8">
    <header class="space-y-6">
      <RouterLink
        to="/projects"
        class="-ml-1 inline-flex items-center gap-1.5 rounded-md px-1 text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
      >
        <ArrowLeft aria-hidden="true" class="size-4" />
        All projects
      </RouterLink>

      <div class="space-y-4">
        <p class="text-sm text-muted-foreground">
          <span class="font-medium tabular-nums text-foreground">{{ project.year }}</span>
          <template v-for="item in meta" :key="item"> · {{ item }}</template>
        </p>
        <h1 class="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">{{ project.title }}</h1>
        <p class="max-w-[68ch] text-lg leading-relaxed text-muted-foreground">{{ project.description }}</p>
      </div>

      <div class="flex flex-wrap items-center gap-3">
        <Button
          v-for="(link, index) in project.links"
          :key="link.href"
          as-child
          :variant="index === 0 ? 'default' : 'outline'"
          size="lg"
          class="h-11 px-5"
        >
          <a :href="link.href" target="_blank" rel="noopener noreferrer">
            {{ link.label }}
            <ArrowUpRight aria-hidden="true" />
            <span class="sr-only">(opens in a new tab)</span>
          </a>
        </Button>
        <p v-if="!project.links.length && project.isPrivate" class="text-sm text-muted-foreground">
          Private codebase: the source belongs to the employer or client and is not public.
        </p>
      </div>
    </header>

    <ProjectDiagram v-if="project.diagrams.length" :diagram="project.diagrams[0]" />

    <div class="divide-y border-y">
      <section v-if="project.whyItMatters" aria-labelledby="why-title" :class="rowClass">
        <h2 id="why-title" :class="labelClass">Why it matters</h2>
        <p :class="textClass">{{ project.whyItMatters }}</p>
      </section>

      <section v-if="project.role" aria-labelledby="role-title" :class="rowClass">
        <h2 id="role-title" :class="labelClass">My role</h2>
        <p :class="textClass">{{ project.role }}</p>
      </section>

      <section v-if="project.impact.length" aria-labelledby="impact-title" :class="rowClass">
        <h2 id="impact-title" :class="labelClass">Impact</h2>
        <ul class="max-w-[68ch] space-y-4">
          <li v-for="metric in project.impact" :key="metric.result" class="space-y-0.5">
            <p class="text-base font-medium leading-relaxed text-foreground">{{ metric.result }}</p>
            <p v-if="metric.context" class="text-sm text-muted-foreground">{{ metric.context }}</p>
          </li>
        </ul>
      </section>

      <template v-if="project.architecture">
        <section v-if="project.architecture.system" aria-labelledby="built-title" :class="rowClass">
          <h2 id="built-title" :class="labelClass">What was built</h2>
          <p :class="textClass">{{ project.architecture.system }}</p>
        </section>
        <section v-if="project.architecture.why" aria-labelledby="approach-title" :class="rowClass">
          <h2 id="approach-title" :class="labelClass">Why this approach</h2>
          <p :class="textClass">{{ project.architecture.why }}</p>
        </section>
        <section v-if="project.architecture.tradeoff" aria-labelledby="tradeoff-title" :class="rowClass">
          <h2 id="tradeoff-title" :class="labelClass">Trade-off</h2>
          <p :class="textClass">{{ project.architecture.tradeoff }}</p>
        </section>
      </template>

      <section v-if="project.highlights.length" aria-labelledby="contrib-title" :class="rowClass">
        <h2 id="contrib-title" :class="labelClass">Key contributions</h2>
        <ul class="max-w-[68ch] list-disc space-y-2.5 pl-5 text-base leading-relaxed text-muted-foreground marker:text-muted-foreground/60">
          <li v-for="point in project.highlights" :key="point">{{ point }}</li>
        </ul>
      </section>

      <section v-if="project.stack.length" aria-labelledby="stack-title" :class="rowClass">
        <h2 id="stack-title" :class="labelClass">Stack</h2>
        <p class="max-w-[68ch] text-base leading-relaxed text-foreground">{{ project.stack.join(' · ') }}</p>
      </section>

      <section v-if="project.diagrams.length > 1" aria-labelledby="diagrams-title" :class="rowClass">
        <h2 id="diagrams-title" :class="labelClass">More diagrams</h2>
        <div class="space-y-8">
          <ProjectDiagram v-for="diagram in project.diagrams.slice(1)" :key="diagram.src" :diagram="diagram" />
        </div>
      </section>
    </div>

    <nav aria-label="More projects" class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <Button as-child variant="outline" size="lg" class="h-11 self-start px-5">
        <RouterLink to="/projects">
          <ArrowLeft aria-hidden="true" />
          All projects
        </RouterLink>
      </Button>
      <RouterLink
        v-if="nextProject"
        :to="{ name: 'project-detail', params: { id: nextProject.id } }"
        class="group/next rounded-md text-sm outline-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:text-right"
      >
        <span class="block text-muted-foreground">Next project</span>
        <span class="inline-flex items-center gap-1.5 font-semibold text-foreground underline-offset-4 group-hover/next:underline">
          {{ nextProject.title }}
          <ArrowRight aria-hidden="true" class="size-4" />
        </span>
      </RouterLink>
    </nav>
  </article>
</template>
