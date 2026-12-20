<script setup>
import { Download } from '@lucide/vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import { Button } from '@/components/ui/button'
import { useExperienceData } from '@/composables/useExperienceData'
import { usePageMeta } from '@/composables/usePageMeta'

const { experiences, summary, skills } = useExperienceData()

usePageMeta({
  title: 'Experience — Hadinata Jenta',
  description:
    'Work history of Hadinata Jenta: Backend Developer at BRI, Assistant Lecturer at ITERA, and contract full-stack developer at PT Andalas Media Group.',
  path: '/experience',
})
</script>

<template>
  <DefaultLayout>
    <div class="mx-auto max-w-5xl space-y-16 py-4 sm:py-8">
      <header class="space-y-5">
        <h1 class="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">Experience</h1>
        <p v-if="summary" class="max-w-[62ch] text-lg leading-relaxed text-muted-foreground">{{ summary }}</p>
        <Button as-child variant="outline" size="lg" class="h-10 px-4">
          <a href="/Hadinata_Jenta_Latest.pdf" download="Hadinata-Jenta-CV.pdf" type="application/pdf">
            Download CV
            <Download aria-hidden="true" />
          </a>
        </Button>
      </header>

      <section aria-labelledby="work-title" class="space-y-6">
        <h2 id="work-title" class="text-2xl font-bold tracking-tight text-foreground">Work experience</h2>

        <ol class="divide-y border-y">
          <li
            v-for="job in experiences"
            :key="`${job.company}-${job.dateStart}`"
            class="grid gap-3 py-8 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10"
          >
            <p class="text-sm font-medium text-muted-foreground tabular-nums md:pt-1">{{ job.period }}</p>

            <div class="space-y-4">
              <div class="space-y-1">
                <h3 class="text-lg font-semibold text-foreground">{{ job.title }}</h3>
                <p class="text-sm text-muted-foreground">
                  {{ job.company }}<template v-if="job.location"> · {{ job.location }}</template>
                </p>
              </div>

              <ul class="max-w-[72ch] list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed text-muted-foreground marker:text-muted-foreground/60">
                <li v-for="point in job.highlights" :key="point">{{ point }}</li>
              </ul>
            </div>
          </li>
        </ol>
      </section>

      <section v-if="skills.length" aria-labelledby="skills-title" class="space-y-6">
        <h2 id="skills-title" class="text-2xl font-bold tracking-tight text-foreground">Technical skills</h2>

        <dl class="divide-y border-y">
          <div
            v-for="row in skills"
            :key="row.label"
            class="grid gap-1 py-4 md:grid-cols-[12rem_minmax(0,1fr)] md:gap-10"
          >
            <dt class="text-sm font-medium text-foreground">{{ row.label }}</dt>
            <dd class="text-sm leading-relaxed text-muted-foreground">{{ row.value }}</dd>
          </div>
        </dl>
      </section>
    </div>
  </DefaultLayout>
</template>
