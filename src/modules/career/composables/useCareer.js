import { readonly, ref, watch } from 'vue'
import { difficulties } from '../data/difficulties'
import { generateSquad } from '../engine/generateSquad'

const KEY = 'brasfooters:career'

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY))
  } catch {
    return null
  }
}

const career = ref(load())

watch(career, (value) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(value))
  } catch {
    // sem armazenamento: a carreira vale só nesta sessão
  }
})

export function useCareer() {
  function startCareer({ coach, leagueId, club, difficultyId }) {
    const { budget } = difficulties.find((d) => d.id === difficultyId)
    career.value = { coach: coach.trim(), leagueId, club, difficultyId, budget, players: generateSquad() }
  }
  return { career: readonly(career), startCareer }
}
