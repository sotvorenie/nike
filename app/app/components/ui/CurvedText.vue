
<script setup lang="ts">
import { computed, useId } from 'vue'

defineOptions({ name: 'CurvedText' })

interface Props {
  text: string
  size: number
  mobileSize: number
  radius: number
  mobileRadius: number
  position?: 'top' | 'bottom'
  fontSize?: number
  mobileFontSize?: number
  fontWeight?: string | number
  fontFamily?: string
  color?: string
  letterSpacing?: number
  mobileLetterSpacing?: number
}

const props = withDefaults(defineProps<Props>(), {
  position: 'top',
  fontSize: 16,
  mobileFontSize: 16,
  fontWeight: 600,
  fontFamily: 'inherit',
  color: 'currentColor',
  letterSpacing: 0,
  mobileLetterSpacing: 0,
})

const { isMobile } = useResponsive()

const id = `curve-${useId()}`

const adaptiveSize = computed(() =>
    isMobile.value ? props.mobileSize : props.size
)

const adaptiveRadius = computed(() =>
    isMobile.value ? props.mobileRadius : props.radius
)

const adaptiveFontSize = computed(() =>
    isMobile.value ? props.mobileFontSize : props.fontSize
)

const adaptiveLetterSpacing = computed(() =>
    isMobile.value ? props.mobileLetterSpacing : props.letterSpacing
)

const center = computed(() => adaptiveSize.value / 2)

const path = computed(() => {
  const r = adaptiveRadius.value / 2
  const c = center.value

  const textWidth =
      props.text.length * adaptiveFontSize.value * 0.6 +
      Math.max(0, props.text.length - 1) * adaptiveLetterSpacing.value

  const extraAngle = Math.min(
      80,
      (textWidth / r) * (180 / Math.PI)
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
      :viewBox="`0 0 ${adaptiveSize} ${adaptiveSize}`"
      xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <path :id="id" :d="path" />
    </defs>

    <text
        :fill="color"
        :font-size="adaptiveFontSize"
        :font-weight="fontWeight"
        :font-family="fontFamily"
        :letter-spacing="adaptiveLetterSpacing"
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
