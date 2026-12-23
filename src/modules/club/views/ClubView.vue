<script setup>
import { useCareer } from '@/modules/career/composables/useCareer'
import { formatEuros } from '@/modules/career/data/difficulties'
import { useSquad } from '@/modules/squad/composables/useSquad'
const { career } = useCareer()
const { startersTalent, startersCount } = useSquad()
</script>

<template>
  <h1>{{ career.club }}</h1>
  <p>Treinador: <strong>{{ career.coach }}</strong></p>
  <p>Caixa: <strong>{{ formatEuros(career.budget) }}</strong></p>
  <p>Talento dos titulares: <strong>{{ startersTalent }}</strong> ({{ startersCount }}/11 escalados)</p>
  <p v-if="startersCount < 11">
    <RouterLink to="/squad">Escale os 11 titulares antes da partida</RouterLink>
  </p>
  <p>
    <RouterLink to="/match">Jogar a próxima partida</RouterLink> ·
    <RouterLink to="/contratacao">Ir à contratação</RouterLink>
  </p>
</template>
