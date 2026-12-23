import { computed } from 'vue'
import { useCareer } from '@/modules/career/composables/useCareer'

export function useSquad() {
  const { career } = useCareer()
  const players = computed(() => career.value?.players ?? [])
  const strength = computed(() =>
    Math.round(players.value.reduce((sum, p) => sum + p.rating, 0) / (players.value.length || 1)),
  )
  return { players, strength }
}
