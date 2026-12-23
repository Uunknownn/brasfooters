import { first, last } from '../data/names'

const shape = [['GOL', 'Goleiro', 2], ['DEF', 'Defensor', 6], ['MEI', 'Meia', 6], ['ATA', 'Atacante', 4]]

// 18 jogadores genéricos e fracos (talento 45–58), para serem substituídos.
export function generateSquad(random = Math.random) {
  let id = 0
  const used = new Set()
  const name = () => {
    let n
    do {
      n = `${first[Math.floor(random() * first.length)]} ${last[Math.floor(random() * last.length)]}`
    } while (used.has(n))
    used.add(n)
    return n
  }
  return shape.flatMap(([position, , count]) =>
    Array.from({ length: count }, () => ({
      id: ++id,
      name: name(),
      position,
      talent: 45 + Math.floor(random() * 14),
      energy: 100,
      forSale: false,
      minPrice: 0,
    })),
  )
}
