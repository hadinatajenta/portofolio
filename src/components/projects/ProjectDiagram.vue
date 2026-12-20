<script setup>
import { ref } from 'vue'
import { ArrowUpRight, Maximize2, X } from '@lucide/vue'
import { Button } from '@/components/ui/button'

defineProps({
  diagram: { type: Object, required: true },
})

const dialog = ref(null)

function open() {
  dialog.value?.showModal()
}

function close() {
  dialog.value?.close()
}

// A click on the backdrop lands on the <dialog> element itself.
function onDialogClick(event) {
  if (event.target === dialog.value) close()
}
</script>

<template>
  <figure class="space-y-3">
    <button
      type="button"
      class="group/diagram relative block w-full cursor-zoom-in overflow-hidden rounded-xl border bg-muted outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
      :aria-label="`Enlarge diagram: ${diagram.title}`"
      @click="open"
    >
      <img
        :src="diagram.src"
        :alt="diagram.title"
        :width="diagram.width"
        :height="diagram.height"
        loading="lazy"
        decoding="async"
        class="h-auto w-full"
      />
      <span
        aria-hidden="true"
        class="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-md bg-background px-2 py-1 text-xs font-medium text-foreground"
      >
        <Maximize2 class="size-3.5" />
        Enlarge
      </span>
    </button>
    <figcaption v-if="diagram.caption" class="text-sm leading-relaxed text-muted-foreground">
      {{ diagram.caption }}
    </figcaption>
  </figure>

  <dialog
    ref="dialog"
    class="m-auto max-h-[calc(100dvh-2rem)] w-[min(80rem,calc(100vw-2rem))] max-w-none overflow-hidden rounded-xl border bg-background p-0 text-foreground backdrop:bg-background/90"
    :aria-label="diagram.title"
    @click="onDialogClick"
  >
    <div class="flex items-center justify-between gap-3 border-b px-4 py-2.5">
      <p class="truncate text-sm font-semibold">{{ diagram.title }}</p>
      <div class="flex shrink-0 items-center gap-1">
        <Button as-child variant="ghost" size="sm">
          <a :href="diagram.src" target="_blank" rel="noopener noreferrer">
            Full size
            <ArrowUpRight aria-hidden="true" />
          </a>
        </Button>
        <Button variant="ghost" size="icon" aria-label="Close" autofocus @click="close">
          <X aria-hidden="true" />
        </Button>
      </div>
    </div>
    <img
      :src="diagram.src"
      :alt="diagram.title"
      :width="diagram.width"
      :height="diagram.height"
      loading="lazy"
      class="h-auto max-h-[calc(100dvh-6rem)] w-full bg-muted object-contain"
    />
  </dialog>
</template>
