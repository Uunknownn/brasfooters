<script setup>
import { useSquad } from '@/modules/squad/composables/useSquad'
const { strength } = useSquad()
</script>

<template>
  <h1>Your club</h1>
  <p>Squad strength: <strong>{{ strength }}</strong></p>
  <RouterLink to="/match">Play the next match</RouterLink>
</template>
