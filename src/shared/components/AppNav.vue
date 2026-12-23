<script setup>
import { useCareer } from '@/modules/career/composables/useCareer'
const { career } = useCareer()
</script>

<template>
  <nav>
    <strong>Brasfooters</strong>
    <template v-if="career">
      <RouterLink to="/clube">Clube</RouterLink>
      <RouterLink to="/squad">Elenco</RouterLink>
      <RouterLink to="/contratacao">Contratação</RouterLink>
      <RouterLink to="/match">Partida</RouterLink>
      <RouterLink to="/">Início</RouterLink>
    </template>
  </nav>
</template>

<style scoped>
nav { display: flex; flex-wrap: wrap; gap: 1.25rem; padding: 1rem; background: var(--pitch); color: var(--chalk); }
strong { margin-right: auto; }
a { color: inherit; text-decoration: none; }
a.router-link-active { border-bottom: 3px solid var(--flag); }
</style>
