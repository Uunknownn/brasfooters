// Pure game logic, independent of Vue.
function goals(attack, defense, random) {
  const chance = 0.3 * (attack / (attack + defense))
  return Array.from({ length: 10 }, () => random() < chance).filter(Boolean).length
}

export function simulateMatch(home, away, random = Math.random) {
  return { home: goals(home, away, random), away: goals(away, home, random) }
}
