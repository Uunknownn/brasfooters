import { ref } from 'vue'
import { useCareer } from '@/modules/career/composables/useCareer'

const offers = ref([]) // { playerId, club, amount }

// Mesma fórmula de valor do mercado de dados.
export function marketValue(p) {
  const v = 2_000_000 * 1.22 ** (p.talent - 70)
  return Math.max(50_000, Math.round(v / 10_000) * 10_000)
}

export function useTransfer() {
  const { career, update } = useCareer()
  const selectedClub = ref('')

  const marketSquad = (club) => career.value?.market?.[club] ?? []

  // À venda custa o valor pedido; não listado custa o dobro do valor de mercado.
  const buyPrice = (p) => (p.s ? p.v : p.v * 2)

  function buy(club, index) {
    const c = career.value
    const target = marketSquad(club)[index]
    if (!c || !target) return
    const price = buyPrice(target)
    if (price > c.budget) return
    update((car) => {
      const [pl] = car.market[club].splice(index, 1)
      const id = Math.max(0, ...car.players.map((x) => x.id)) + 1
      car.players.push({ id, name: pl.n, position: pl.p, talent: pl.t, energy: pl.e, forSale: false, minPrice: 0 })
      car.budget -= price
    })
  }

  // Contrata um jogador de clube que não faz parte das cinco ligas do jogo.
  function buyWorld(club, target) {
    const price = buyPrice(target)
    if (price > career.value.budget) return
    update((car) => {
      const id = Math.max(0, ...car.players.map((x) => x.id)) + 1
      car.players.push({ id, name: target.n, position: target.p, talent: target.t, energy: target.e, forSale: false, minPrice: 0 })
      car.bought.push(`${club}|${target.n}`)
      car.budget -= price
    })
  }

  // Coloca um jogador meu à venda e sorteia ofertas de clubes aleatórios
  // (podem ficar abaixo ou acima do preço mínimo exigido).
  function listForSale(playerId, minPrice) {
    const c = career.value
    const player = c?.players.find((p) => p.id === playerId)
    if (!player) return
    update((car) => {
      const p = car.players.find((x) => x.id === playerId)
      p.forSale = true
      p.minPrice = minPrice
    })
    const allClubs = Object.keys(c.market)
    const n = 2 + Math.floor(Math.random() * 2) // 2–3 ofertas
    offers.value = Array.from({ length: n }, () => {
      const factor = 0.8 + Math.random() * 0.5 // 80%–130% do mínimo
      return {
        playerId,
        club: allClubs[Math.floor(Math.random() * allClubs.length)],
        amount: Math.max(50_000, Math.round((minPrice * factor) / 1000) * 1000),
      }
    })
  }

  function acceptOffer(offer) {
    update((c) => {
      const i = c.players.findIndex((p) => p.id === offer.playerId)
      if (i < 0) return
      const [pl] = c.players.splice(i, 1)
      c.lineup = c.lineup.filter((id) => id !== pl.id)
      c.budget += offer.amount
    })
    offers.value = offers.value.filter((o) => o !== offer)
  }

  function rejectOffer(offer) {
    offers.value = offers.value.filter((o) => o !== offer)
  }

  return { selectedClub, marketSquad, buyPrice, buy, buyWorld, listForSale, offers, acceptOffer, rejectOffer }
}
