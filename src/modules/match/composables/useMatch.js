import { ref, watch } from 'vue'
import { useCareer } from '@/modules/career/composables/useCareer'
import { useSquad, effectiveTalent } from '@/modules/squad/composables/useSquad'
import { simulateMatch } from '../engine/simulate'

const result = ref(null)

export function useMatch() {
  const { career } = useCareer()
  const { startersEffective, applyMatchWear, startersCount } = useSquad()
  watch(() => career.value?.players, () => (result.value = null))

  function play() {
    if (startersCount.value < 11) return
    const { leagueId, club } = career.value
    const rivals = career.value.market
      ? Object.keys(career.value.market).filter((c) => c !== club)
      : []
    const rival = rivals[Math.floor(Math.random() * rivals.length)]
    const rivalStrength = Math.round(
      (career.value.market?.[rival] ?? []).reduce((s, p) => s + p.t, 0) / 18 || 70,
    )
    result.value = { club, rival, ...simulateMatch(startersEffective.value, rivalStrength) }
    applyMatchWear()
  }
  return { result, play, startersCount }
}
