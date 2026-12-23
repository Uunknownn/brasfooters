import { computed } from 'vue'
import { useCareer } from '@/modules/career/composables/useCareer'

export const STARTERS = 11

// Talento efetivo cai com a energia (0% de energia = 60% do talento).
export function effectiveTalent(p) {
  return Math.round(p.talent * (0.6 + (0.4 * p.energy) / 100))
}

export function useSquad() {
  const { career, update } = useCareer()
  const players = computed(() => career.value?.players ?? [])
  const lineup = computed(() => career.value?.lineup ?? [])
  const starters = computed(() => players.value.filter((p) => lineup.value.includes(p.id)))
  const startersCount = computed(() => starters.value.length)

  const talent = computed(() =>
    Math.round(players.value.reduce((sum, p) => sum + p.talent, 0) / (players.value.length || 1)),
  )
  const startersTalent = computed(() =>
    Math.round(starters.value.reduce((sum, p) => sum + p.talent, 0) / (starters.value.length || 1)),
  )
  const startersEffective = computed(() =>
    starters.value.length
      ? Math.round(starters.value.reduce((sum, p) => sum + effectiveTalent(p), 0) / starters.value.length)
      : 0,
  )

  // Escala/descale um jogador entre os 11 titulares.
  function toggleLineup(id) {
    update((c) => {
      const i = c.lineup.indexOf(id)
      if (i >= 0) c.lineup.splice(i, 1)
      else if (c.lineup.length < STARTERS) c.lineup.push(id)
    })
  }

  // Desgaste pós-partida: titulares perdem energia, o banco descansa e recupera.
  function applyMatchWear() {
    update((c) => {
      for (const p of c.players) {
        if (c.lineup.includes(p.id)) p.energy = Math.max(5, p.energy - (12 + Math.floor(Math.random() * 17)))
        else p.energy = Math.min(100, p.energy + 20)
      }
    })
  }

  return { players, lineup, starters, startersCount, talent, startersTalent, startersEffective, toggleLineup, applyMatchWear }
}
