import { readonly, ref, watch } from 'vue'
import { difficulties } from '../data/difficulties'
import { generateSquad } from '../engine/generateSquad'
import realPlayers from '../data/realPlayers.json'
import removedPlayers from '../data/removedPlayers.json'

const KEY = 'brasfooters:career'
const VERSION = 3

// v3: elencos reais atualizados e somente futebol masculino.
function upgrade(saved) {
  const removed = new Set(removedPlayers)
  const out = saved.players.filter((p) => removed.has(p.name))
  const players = saved.players.filter((p) => !removed.has(p.name))
  const mine = new Set(players.map((p) => p.name))
  const market = Object.fromEntries(
    Object.entries(realPlayers).map(([club, list]) => [club, list.filter((p) => !mine.has(p.n))]),
  )
  // Devolve o valor de mercado de quem saiu do elenco.
  const refund = out.reduce((sum, p) => sum + Math.round(2_000_000 * 1.22 ** (p.talent - 70)), 0)
  return {
    ...saved,
    version: VERSION,
    players,
    market,
    bought: [],
    budget: saved.budget + refund,
    lineup: (saved.lineup ?? []).filter((id) => players.some((p) => p.id === id)),
  }
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    if (!saved) return null
    if (!saved.version || saved.version < 2) {
      // Carreira antiga: recria o elenco no formato novo (talento/energia).
      return upgrade({ ...saved, players: generateSquad(), lineup: [] })
    }
    return saved.version < VERSION ? upgrade(saved) : saved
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
}, { deep: true })

export function useCareer() {
  function startCareer({ coach, leagueId, club, difficultyId }) {
    const { budget } = difficulties.find((d) => d.id === difficultyId)
    career.value = {
      coach: coach.trim(),
      leagueId,
      club,
      difficultyId,
      budget,
      version: VERSION,
      bought: [],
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
