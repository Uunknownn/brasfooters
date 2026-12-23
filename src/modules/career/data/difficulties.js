export const difficulties = [
  { id: 'easy', name: 'Fácil', budget: 100_000_000 },
  { id: 'normal', name: 'Normal', budget: 50_000_000 },
  { id: 'hard', name: 'Difícil', budget: 20_000_000 },
  { id: 'legend', name: 'Lendário', budget: 5_000_000 },
]

export const formatEuros = (value) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(value)
