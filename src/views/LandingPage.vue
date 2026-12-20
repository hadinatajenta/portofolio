<template>
  <DefaultLayout>
    <div class="flex flex-col gap-8 lg:gap-12">
      <HeroSection />
      <ProjectSection />
    </div>
  </DefaultLayout>
</template>

<script setup>
import { usePageMeta } from '@/composables/usePageMeta'
import HeroSection from '@/components/sections/HeroSection.vue'
import DefaultLayout from '@/layouts/DefaultLayout.vue'
import ProjectSection from '@/components/sections/ProjectSection.vue'

usePageMeta({
  title: 'Hadinata Jenta — Backend Engineer (Go, PHP/Laravel)',
  description:
    'Hadinata Jenta is a Backend Engineer at Bank Rakyat Indonesia (BRI), building payment and merchant management microservices in Go and PHP/Laravel.',
  path: '/',
  schema: {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: 'https://hadinata.me/',
    mainEntity: { '@id': 'https://hadinata.me/#person' },
  },
})
</script>

<style scoped></style>
