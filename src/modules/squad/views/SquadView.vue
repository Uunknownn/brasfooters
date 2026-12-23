<script setup>
import { useSquad } from '../composables/useSquad'
const { players } = useSquad()
</script>

<template>
  <h1>Squad</h1>
  <table>
    <thead><tr><th>Player</th><th>Position</th><th>Rating</th></tr></thead>
    <tbody>
      <tr v-for="p in players" :key="p.id"><td>{{ p.name }}</td><td>{{ p.position }}</td><td>{{ p.rating }}</td></tr>
    </tbody>
  </table>
</template>
