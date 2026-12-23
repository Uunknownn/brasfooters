<script setup>
import { useSquad, STARTERS } from '../composables/useSquad'
const { players, talent, lineup, startersCount, toggleLineup } = useSquad()
</script>

<template>
  <h1>Elenco</h1>
  <p>Talento médio do elenco: <strong>{{ talent }}</strong></p>
  <p>
    Escalação: <strong>{{ startersCount }}/{{ STARTERS }}</strong> titulares.
    Quem fica no banco descansa e recupera energia na próxima partida.
  </p>
  <table>
    <thead><tr><th>Jogador</th><th>Posição</th><th>Talento</th><th>Energia</th><th>Titular</th></tr></thead>
    <tbody>
      <tr v-for="p in players" :key="p.id">
        <td>{{ p.name }}</td>
        <td>{{ p.position }}</td>
        <td>{{ p.talent }}</td>
        <td>{{ p.energy }}/100</td>
        <td>
          <input
            type="checkbox"
            :checked="lineup.includes(p.id)"
            :disabled="startersCount >= STARTERS && !lineup.includes(p.id)"
            :aria-label="`Escalar ${p.name}`"
            @change="toggleLineup(p.id)"
          />
        </td>
      </tr>
    </tbody>
  </table>
</template>
