import { ref } from 'vue'
import { useSquad } from '@/modules/squad/composables/useSquad'
import { simulateMatch } from '../engine/simulate'

const result = ref(null)

export function useMatch() {
  const { strength } = useSquad()
  const play = () => { result.value = simulateMatch(strength.value, 74) }
  return { result, play }
}
