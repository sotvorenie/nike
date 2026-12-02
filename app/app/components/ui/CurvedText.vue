
<script setup lang="ts">
import { computed, useId } from 'vue'

defineOptions({ name: 'CurvedText' })

interface Props {
  text: string
  size: number
  radius: number
  position?: 'top' | 'bottom'
  fontSize?: number
  fontWeight?: string | number
  fontFamily?: string
  color?: string
  letterSpacing?: number
}

const props = withDefaults(defineProps<Props>(), {
  position: 'top',
  fontSize: 16,
  fontWeight: 600,
  fontFamily: 'inherit',
  color: 'currentColor',
  letterSpacing: 0,
})

const id = `curve-${useId()}`
const center = computed(() => props.size / 2)


const path = computed(() => {
  const r = props.radius / 2
  const c = center.value

  // Дополнительная длина дуги для текста
  const extraAngle = Math.min(
      80,
      (props.text.length * props.fontSize * 0.6 / r) * (180 / Math.PI)
  )

  const startAngle = props.position === 'top'
      ? 180 + extraAngle
      : 180 - extraAngle

  const endAngle = props.position === 'top'
      ? -extraAngle
      : extraAngle

  const point = (angle: number) => {
    const rad = angle * Math.PI / 180
    return {
      x: c + r * Math.cos(rad),
      y: c - r * Math.sin(rad),
    }
  }

  const start = point(startAngle)
  const end = point(endAngle)

  const largeArc = extraAngle > 0 ? 1 : 0
  const sweep = props.position === 'top' ? 1 : 0

  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} ${sweep} ${end.x} ${end.y}`
})
</script>

<template>
  <svg
      class="curved-text"
      :viewBox="`0 0 ${size} ${size}`"
      xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <path :id="id" :d="path" />
    </defs>

    <text
        :fill="color"
        :font-size="fontSize"
        :font-weight="fontWeight"
        :font-family="fontFamily"
        :letter-spacing="letterSpacing"
    >
      <textPath
          :href="`#${id}`"
          startOffset="50%"
          text-anchor="middle"
      >
        {{ text }}
      </textPath>
    </text>
  </svg>
</template>

<style scoped>
.curved-text {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  pointer-events: none;
}
</style>
