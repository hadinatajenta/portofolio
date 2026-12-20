<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { Menu, Moon, Sun, X } from '@lucide/vue'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/composables/useTheme'

// Contact is reached through the "Let's talk" button, so it is not repeated here.
const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/experience', label: 'Experience' },
]

const route = useRoute()
const { isDark, toggleTheme } = useTheme()

const isOpen = ref(false)

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => window.removeEventListener('keydown', onKeydown))

watch(() => route.fullPath, closeMenu)

function isActive(path) {
  if (path === '/') return route.path === '/'
  return route.path === path || route.path.startsWith(`${path}/`)
}

function toggleMenu() {
  isOpen.value = !isOpen.value
}

function closeMenu() {
  isOpen.value = false
}

function onKeydown(event) {
  if (event.key === 'Escape' && isOpen.value) closeMenu()
}
</script>

<template>
  <header class="sticky inset-x-0 top-0 z-50 bg-background/85 backdrop-blur-md">
    <div class="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
      <!-- desktop navigation -->
      <nav aria-label="Main" class="-ml-3 hidden items-center gap-1 md:flex">
        <RouterLink
          v-for="item in NAV_ITEMS"
          :key="item.to"
          :to="item.to"
          :aria-current="isActive(item.to) ? 'page' : undefined"
          class="rounded-md px-3 py-2 text-sm font-medium outline-none transition-colors duration-150 focus-visible:ring-3 focus-visible:ring-ring/50"
          :class="isActive(item.to) ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'"
        >
          {{ item.label }}
        </RouterLink>
      </nav>

      <!-- mobile menu trigger -->
      <Button
        variant="ghost"
        size="icon-lg"
        class="-ml-2 aria-expanded:bg-transparent md:hidden"
        :aria-label="isOpen ? 'Close menu' : 'Open menu'"
        :aria-expanded="isOpen"
        aria-controls="mobile-navigation"
        @click="toggleMenu"
      >
        <X v-if="isOpen" class="size-5" aria-hidden="true" />
        <Menu v-else class="size-5" aria-hidden="true" />
      </Button>

      <Button as-child size="lg" class="px-4">
        <RouterLink to="/contact">Let's talk</RouterLink>
      </Button>
    </div>

    <!-- mobile menu -->
    <Transition
      enter-active-class="transition duration-150 ease-snappy"
      leave-active-class="transition duration-100 ease-in"
      enter-from-class="-translate-y-2 opacity-0"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <div v-if="isOpen" id="mobile-navigation" class="bg-background md:hidden">
        <nav aria-label="Mobile" class="mx-auto flex max-w-7xl flex-col gap-1 px-4 pt-2 pb-4 sm:px-6">
          <RouterLink
            v-for="item in NAV_ITEMS"
            :key="item.to"
            :to="item.to"
            :aria-current="isActive(item.to) ? 'page' : undefined"
            class="rounded-lg px-3 py-3 text-base font-medium outline-none transition-colors duration-150 focus-visible:ring-3 focus-visible:ring-ring/50"
            :class="isActive(item.to) ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted hover:text-foreground'"
            @click="closeMenu"
          >
            {{ item.label }}
          </RouterLink>

          <button
            type="button"
            class="flex items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-muted-foreground outline-none transition-colors duration-150 hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            :aria-label="isDark ? 'Switch to light theme' : 'Switch to dark theme'"
            @click="toggleTheme"
          >
            <span>Appearance</span>
            <span class="flex items-center gap-2 text-sm text-foreground">
              <Moon v-if="isDark" class="size-4" aria-hidden="true" />
              <Sun v-else class="size-4" aria-hidden="true" />
              {{ isDark ? 'Dark' : 'Light' }}
            </span>
          </button>
        </nav>
      </div>
    </Transition>
  </header>
</template>
