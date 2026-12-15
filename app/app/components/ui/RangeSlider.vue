<script setup lang="ts">
import { computed, ref } from 'vue'

const props = withDefaults(defineProps<{
  modelValue: [number, number]
  min?: number
  max?: number
  step?: number
}>(), {
  min: 0,
  max: 100,
  step: 1,
})

const emit = defineEmits<{
  (e: 'update:modelValue', value: [number, number]): void
}>()

const trackRef = ref<HTMLDivElement | null>(null)
const dragging = ref<'from' | 'to' | null>(null)

const from = computed(() => props.modelValue[0])
const to = computed(() => props.modelValue[1])

const fromPercent = computed(() =>
    ((from.value - props.min) / (props.max - props.min)) * 100
)
const toPercent = computed(() =>
    ((to.value - props.min) / (props.max - props.min)) * 100
)

function clamp(v: number): number {
  return Math.min(props.max, Math.max(props.min, v))
}

function roundToStep(v: number): number {
  const s = props.step
  return Math.round((v - props.min) / s) * s + props.min
}

function valueFromClientX(clientX: number): number {
  const el = trackRef.value
  if (!el) return props.min
  const rect = el.getBoundingClientRect()
  const ratio = (clientX - rect.left) / rect.width
  const raw = props.min + ratio * (props.max - props.min)
  return clamp(roundToStep(raw))
}

function onPointerDown(which: 'from' | 'to', e: PointerEvent) {
  e.preventDefault()
  dragging.value = which
  ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
}

function onPointerMove(e: PointerEvent) {
  if (!dragging.value) return
  const v = valueFromClientX(e.clientX)
  const [a, b] = props.modelValue

  if (dragging.value === 'from') {
    emit('update:modelValue', [Math.min(v, b), b])
  } else {
    emit('update:modelValue', [a, Math.max(v, a)])
  }
}

function onPointerUp() {
  dragging.value = null
}
</script>

<template>
  <div
      class="w-full select-none flex items-center gap-4"
      @pointermove="onPointerMove"
      @pointerup="onPointerUp"
      @pointercancel="onPointerUp"
  >
    <span class="text-sm font-medium">{{min}}</span>

    <div ref="trackRef" class="relative h-1 rounded-full bg-neutral-200 w-full">
      <div
          class="absolute top-0 h-full rounded-full bg-black"
          :style="{ left: fromPercent + '%', width: (toPercent - fromPercent) + '%' }"
      />

      <button type="button"
          class="absolute top-1/2 h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none rounded-full border-2 border-black bg-white p-0 active:cursor-grabbing"
          :style="{ left: fromPercent + '%' }"
          :aria-label="`Min ${from}`"
          @pointerdown="onPointerDown('from', $event)"
      >
        <span v-if="dragging === 'from'"
              class="bg-light px-1 pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-black"
        >
          {{ from.toFixed(2) }}
        </span>
      </button>

      <button

          type="button"
          class="absolute top-1/2 h-[18px] w-[18px] -translate-x-1/2 -translate-y-1/2 cursor-grab touch-none rounded-full border-2 border-black bg-white p-0 active:cursor-grabbing"
          :style="{ left: toPercent + '%' }"
          :aria-label="`Max ${to}`"
          @pointerdown="onPointerDown('to', $event)"
      >
        <span v-if="dragging === 'to'"
              class="bg-light px-1 pointer-events-none absolute bottom-[calc(100%+8px)] left-1/2 -translate-x-1/2 whitespace-nowrap text-xs text-black"
        >
          {{ to.toFixed(2) }}
        </span>
      </button>
    </div>

    <span class="text-sm font-medium">{{max}}</span>
  </div>
</template>