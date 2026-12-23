<script setup>
import { useCareer } from '@/modules/career/composables/useCareer'
import { formatEuros } from '@/modules/career/data/difficulties'
import { useSquad } from '@/modules/squad/composables/useSquad'
const { career } = useCareer()
const { strength } = useSquad()
</script>

<template>
  <h1>{{ career.club }}</h1>
  <p>Treinador: <strong>{{ career.coach }}</strong></p>
  <p>Caixa: <strong>{{ formatEuros(career.budget) }}</strong></p>
  <p>Força do elenco: <strong>{{ strength }}</strong></p>
  <RouterLink to="/match">Jogar a próxima partida</RouterLink>
</template>
