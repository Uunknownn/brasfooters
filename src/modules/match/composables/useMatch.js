import { ref, watch } from 'vue'
import { useCareer } from '@/modules/career/composables/useCareer'
import { leagues } from '@/modules/career/data/leagues'
import { useSquad } from '@/modules/squad/composables/useSquad'
import { simulateMatch } from '../engine/simulate'

const result = ref(null)

export function useMatch() {
  const { career } = useCareer()
  const { strength } = useSquad()
  watch(() => career.value?.players, () => (result.value = null))

  function play() {
    const { leagueId, club } = career.value
    const rivals = leagues.find((l) => l.id === leagueId).clubs.filter((c) => c !== club)
    const rival = rivals[Math.floor(Math.random() * rivals.length)]
    result.value = { club, rival, ...simulateMatch(strength.value, 70) }
  }
  return { result, play }
}
