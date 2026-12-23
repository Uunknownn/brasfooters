import { readonly, ref, watch } from 'vue'
import { difficulties } from '../data/difficulties'
import { generateSquad } from '../engine/generateSquad'
import realPlayers from '../data/realPlayers.json'

const KEY = 'brasfooters:career'

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    if (!saved) return null
    if (!saved.version || saved.version < 2) {
      // Carreira antiga: recria o elenco no formato novo (talento/energia).
      return { ...saved, version: 2, players: generateSquad(), lineup: [], market: structuredClone(realPlayers) }
    }
    return saved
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
    career.value = {
      coach: coach.trim(),
      leagueId,
      club,
      difficultyId,
      budget,
      version: 2,
      players: generateSquad(),
      lineup: [],
      market: structuredClone(realPlayers),
    }
  }

  // Muta a carreira salva (só o jogo usa; fora é somente leitura).
  function update(fn) {
    if (career.value) fn(career.value)
  }

  return { career: readonly(career), startCareer, update }
}
