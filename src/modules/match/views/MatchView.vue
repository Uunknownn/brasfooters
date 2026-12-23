<script setup>
import { useMatch } from '../composables/useMatch'
const { result, play } = useMatch()
</script>

<template>
  <h1>Dia de jogo</h1>
  <p v-if="result" aria-live="polite">{{ result.club }} {{ result.home }} – {{ result.away }} {{ result.rival }}</p>
  <p v-else>Nenhuma partida disputada ainda.</p>
  <button type="button" @click="play">Jogar partida</button>
</template>
