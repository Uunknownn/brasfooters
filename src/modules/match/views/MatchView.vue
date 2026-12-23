<script setup>
import { useMatch } from '../composables/useMatch'
const { result, play } = useMatch()
</script>

<template>
  <h1>Match day</h1>
  <p v-if="result" aria-live="polite">Your club {{ result.home }} – {{ result.away }} Rivals</p>
  <p v-else>No match played yet.</p>
  <button type="button" @click="play">Play match</button>
</template>
