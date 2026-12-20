<script setup>
import { RouterLink } from 'vue-router'
import { ArrowRight, Download } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { useHeroData } from '@/composables/useHeroData'

const { hero } = useHeroData()
</script>

<template>
  <section
    id="hero"
    aria-labelledby="hero-title"
    class="grid items-center gap-10 py-4 sm:py-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16"
  >
    <div class="space-y-7">
      <div class="space-y-4">
        <h1 id="hero-title" class="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          {{ hero.title }}
        </h1>
        <p class="max-w-[38ch] text-lg font-medium text-foreground/80 sm:text-xl">
          {{ hero.subtitle }}
        </p>
      </div>

      <p v-if="hero.description" class="max-w-[62ch] text-base leading-relaxed text-muted-foreground">
        {{ hero.description }}
      </p>

      <div class="flex flex-wrap items-center gap-3">
        <Button v-if="hero.primaryCta" as-child size="lg" class="h-11 px-5">
          <a :href="hero.primaryCta.to" download="Hadinata-Jenta-CV.pdf" type="application/pdf">
            {{ hero.primaryCta.label }}
            <Download aria-hidden="true" />
          </a>
        </Button>
        <Button v-if="hero.secondaryCta" as-child variant="outline" size="lg" class="h-11 px-5">
          <RouterLink :to="hero.secondaryCta.to">
            {{ hero.secondaryCta.label }}
            <ArrowRight aria-hidden="true" />
          </RouterLink>
        </Button>
      </div>

      <dl v-if="hero.stats.length" class="grid max-w-lg grid-cols-3 gap-4 border-t pt-6">
        <div v-for="stat in hero.stats" :key="stat.label" class="flex flex-col-reverse gap-1">
          <dt class="text-xs font-medium text-muted-foreground sm:text-sm">{{ stat.label }}</dt>
          <dd class="text-2xl font-bold tracking-tight text-foreground tabular-nums sm:text-3xl">{{ stat.value }}</dd>
        </div>
      </dl>
    </div>

    <div v-if="hero.profileImage" class="flex justify-center lg:justify-end">
      <img
        :src="hero.profileImage.src"
        :srcset="hero.profileImage.srcset"
        sizes="(min-width: 1024px) 420px, (min-width: 640px) 340px, 300px"
        :width="hero.profileImage.width"
        :height="hero.profileImage.height"
        :alt="hero.profileImage.alt"
        fetchpriority="high"
        decoding="async"
        class="aspect-[4/5] h-auto w-full max-w-[300px] rounded-2xl object-cover sm:max-w-[340px] lg:max-w-[420px]"
      />
    </div>
  </section>
</template>
