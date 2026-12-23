const shape = [['GOL', 'Goleiro', 2], ['DEF', 'Defensor', 6], ['MEI', 'Meia', 6], ['ATA', 'Atacante', 4]]

// 18 jogadores genéricos e fracos (força 45–58), para serem substituídos.
export function generateSquad(random = Math.random) {
  let id = 0
  return shape.flatMap(([position, label, count]) =>
    Array.from({ length: count }, (_, i) => ({
      id: ++id,
      name: `${label} ${i + 1}`,
      position,
      rating: 45 + Math.floor(random() * 14),
    })),
  )
}
