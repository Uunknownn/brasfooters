<script setup>
import { computed, reactive } from 'vue'
import { leagues } from '@/modules/career/data/leagues'
import { formatEuros } from '@/modules/career/data/difficulties'
import { useCareer } from '@/modules/career/composables/useCareer'
import { useSquad } from '@/modules/squad/composables/useSquad'
import { useTransfer } from '../composables/useTransfer'
import InternationalSearch from '../components/InternationalSearch.vue'

const { career } = useCareer()
const { players } = useSquad()
const { selectedClub, marketSquad, buyPrice, buy, listForSale, offers, acceptOffer, rejectOffer } = useTransfer()

const clubs = computed(() => leagues.find((l) => l.id === career.value.leagueId)?.clubs ?? [])
const squad = computed(() => marketSquad(selectedClub.value))

const salePrices = reactive({})

const myPlayer = computed(() => {
  const ids = offers.value.map((o) => o.playerId)
  return players.value.find((p) => ids.includes(p.id))
})
const myOffers = computed(() => offers.value.filter((o) => o.playerId === myPlayer.value?.id))

function submitList(p) {
  const min = Number(salePrices[p.id])
  if (!min || min < 50_000) return
  listForSale(p.id, min)
}
</script>

<template>
  <h1>Contratação</h1>

  <section v-if="myPlayer">
    <h2>Ofertas por {{ myPlayer.name }} (mínimo exigido: {{ formatEuros(myPlayer.minPrice) }})</h2>
    <p v-for="o in myOffers" :key="`${o.playerId}-${o.club}`">
      {{ o.club }} oferece <strong>{{ formatEuros(o.amount) }}</strong>
      <button type="button" @click="acceptOffer(o)">Aceitar</button>
      <button type="button" @click="rejectOffer(o)">Recusar</button>
    </p>
    <p v-if="!myOffers.length">Sem ofertas pendentes.</p>
  </section>

  <section>
    <h2>Caixa: {{ formatEuros(career.budget) }}</h2>
    <label>Clube
      <select v-model="selectedClub">
        <option value="" disabled>Escolha o clube</option>
        <option v-for="c in clubs" :key="c" :value="c">{{ c }}</option>
      </select>
    </label>
    <table v-if="squad.length">
      <thead><tr><th>Jogador</th><th>Pos.</th><th>Talento</th><th>Valor de mercado</th><th>Preço</th><th></th></tr></thead>
      <tbody>
        <tr v-for="(p, i) in squad" :key="p.n">
          <td>{{ p.n }}</td>
          <td>{{ p.p }}</td>
          <td>{{ p.t }}</td>
          <td>{{ formatEuros(p.v) }}</td>
          <td>{{ p.s ? 'À venda' : 'Não listado (2×)' }}: <strong>{{ formatEuros(buyPrice(p)) }}</strong></td>
          <td>
            <button type="button" :disabled="buyPrice(p) > career.budget" @click="buy(selectedClub, i)">Contratar</button>
          </td>
        </tr>
      </tbody>
    </table>
  </section>

  <InternationalSearch />

  <section>
    <h2>Meus jogadores</h2>
    <p v-for="p in players" :key="p.id" class="sale">
      <template v-if="p.forSale">
        <strong>{{ p.name }}</strong> — à venda, mínimo exigido: {{ formatEuros(p.minPrice) }}
      </template>
      <template v-else>
        {{ p.name }} ({{ p.position }}, talento {{ p.talent }}, mercado {{ formatEuros(p.v) }})
        <input
          v-model.number="salePrices[p.id]"
          type="number"
          min="50000"
          step="10000"
          :placeholder="`Preço mínimo (ex.: ${p.v * 2})`"
        />
        <button type="button" @click="submitList(p)">Por à venda</button>
      </template>
    </p>
  </section>
</template>

<style scoped>
section { margin-block: 1.5rem; }
.sale { display: flex; gap: .5rem; align-items: center; padding: .3rem 0; flex-wrap: wrap; }
input[type='number'] { width: 14rem; padding: .4rem; font: inherit; }
table button, .sale button { padding: .3rem .7rem; }
td, th { vertical-align: middle; }
</style>
