import { computed, readonly, ref } from 'vue'

// Module-level state is shared by every component that calls useSquad().
const players = ref([
  { id: 1, name: 'Marcos', position: 'GK', rating: 72 },
  { id: 2, name: 'Rafael', position: 'DF', rating: 68 },
  { id: 3, name: 'Juninho', position: 'MF', rating: 77 },
  { id: 4, name: 'Bebeto', position: 'FW', rating: 80 },
])

export function useSquad() {
  const strength = computed(() =>
    Math.round(players.value.reduce((sum, p) => sum + p.rating, 0) / players.value.length),
  )
  return { players: readonly(players), strength }
}
