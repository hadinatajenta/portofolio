<script setup>
// Desktop only. On mobile the theme switch lives in the header menu (SiteHeader.vue).
import { Moon, Sun } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/composables/useTheme'

const { isDark, toggleTheme } = useTheme()
</script>

<template>
  <Button
    size="icon"
    class="fixed right-8 bottom-8 z-40 hidden size-11 rounded-full md:inline-flex"
    :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
    @click="toggleTheme"
  >
    <Moon v-if="isDark" class="size-5" aria-hidden="true" />
    <Sun v-else class="size-5" aria-hidden="true" />
  </Button>
</template>
