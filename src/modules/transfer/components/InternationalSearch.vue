<script setup>
import { computed, onMounted, ref, shallowRef } from 'vue'
import { leagues } from '@/modules/career/data/leagues'
import { formatEuros } from '@/modules/career/data/difficulties'
import { useCareer } from '@/modules/career/composables/useCareer'
import { useTransfer } from '../composables/useTransfer'

const { career } = useCareer()
const { buy, buyWorld, buyPrice } = useTransfer()
const data = shallowRef(null)
const failed = ref(false)
const text = ref('')
const position = ref('')
const country = ref('')

onMounted(async () => {
  try {
    data.value = (await import('../data/world.json')).default
  } catch {
    failed.value = true
  }
})

const norm = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()

// Todos os clubes de fora do país da carreira.
const foreign = computed(() => {
  if (!data.value) return []
  const home = data.value.home
  const fromLeagues = leagues
    .filter((l) => l.id !== career.value.leagueId)
    .flatMap((l) => l.clubs.map((club) => ({ club, country: home[l.id], players: career.value.market[club] ?? [], inGame: true })))
  const bought = new Set(career.value.bought)
  const others = data.value.world
    .filter((c) => c.country !== home[career.value.leagueId])
    .map((c) => ({ ...c, players: c.players.filter((p) => !bought.has(`${c.club}|${p.n}`)) }))
  return [...fromLeagues, ...others]
})

const countries = computed(() => [...new Set(foreign.value.map((c) => c.country))].sort((a, b) => a.localeCompare(b)))
const ready = computed(() => text.value.trim().length >= 2 || country.value !== '')

const results = computed(() => {
  if (!ready.value) return []
  const q = norm(text.value.trim())
  return foreign.value
    .filter((c) => !country.value || c.country === country.value)
    .flatMap((c) =>
      c.players
        .map((p, index) => ({ p, index, club: c.club, inGame: c.inGame }))
        .filter(({ p }) => (!position.value || p.p === position.value) && (norm(p.n).includes(q) || norm(c.club).includes(q))),
    )
    .sort((a, b) => b.p.t - a.p.t)
    .slice(0, 50)
})

function hire(r) {
  if (r.inGame) buy(r.club, r.index)
  else buyWorld(r.club, r.p)
}
</script>

<template>
  <section>
    <h2>Buscar em clubes internacionais</h2>
    <p v-if="failed">Não foi possível carregar os jogadores. Recarregue a página.</p>
    <p v-else-if="!data">Carregando…</p>
    <template v-else>
      <div class="filters">
        <input v-model="text" type="search" placeholder="Jogador ou clube" aria-label="Jogador ou clube" />
        <select v-model="country" aria-label="País">
          <option value="">Todos os países</option>
          <option v-for="c in countries" :key="c">{{ c }}</option>
        </select>
        <select v-model="position" aria-label="Posição">
          <option value="">Todas as posições</option>
          <option v-for="p in ['GOL', 'DEF', 'MEI', 'ATA']" :key="p">{{ p }}</option>
        </select>
      </div>
      <p v-if="!ready">Digite ao menos 2 letras ou escolha um país.</p>
      <p v-else-if="!results.length">Nenhum jogador encontrado.</p>
      <ul v-else>
        <li v-for="r in results" :key="`${r.club}|${r.p.n}|${r.index}`">
          <span><strong>{{ r.p.n }}</strong><br />{{ r.club }} · {{ r.p.p }} · talento {{ r.p.t }}</span>
          <button type="button" :disabled="buyPrice(r.p) > career.budget" @click="hire(r)">
            Contratar {{ formatEuros(buyPrice(r.p)) }}
          </button>
        </li>
      </ul>
      <small>Elencos de {{ data.date.split('-').reverse().join('/') }}.</small>
    </template>
  </section>
</template>

<style scoped>
.filters { display: flex; flex-wrap: wrap; gap: .5rem; }
input, select { padding: .5rem; font: inherit; flex: 1 1 10rem; }
ul { list-style: none; padding: 0; }
li { display: flex; justify-content: space-between; align-items: center; gap: .5rem; padding: .5rem 0; border-bottom: 1px solid var(--line); }
button { padding: .4rem .7rem; }
</style>
