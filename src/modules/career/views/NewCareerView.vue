<script setup>
import { computed, reactive, watch } from 'vue'
import { useRouter } from 'vue-router'
import { leagues } from '../data/leagues'
import { difficulties, formatEuros } from '../data/difficulties'
import { useCareer } from '../composables/useCareer'

const router = useRouter()
const { career, startCareer } = useCareer()
const form = reactive({ coach: '', leagueId: '', club: '', difficultyId: 'normal' })
const clubs = computed(() => leagues.find((l) => l.id === form.leagueId)?.clubs ?? [])
watch(() => form.leagueId, () => (form.club = ''))

function submit() {
  if (!form.coach.trim()) return
  if (career.value && !confirm('Começar de novo apaga a carreira salva. Continuar?')) return
  startCareer(form)
  router.push({ name: 'club' })
}
</script>

<template>
  <h1>Nova carreira</h1>
  <p v-if="career">
    <RouterLink to="/clube">Continuar com {{ career.coach }} no {{ career.club }}</RouterLink>
  </p>
  <form @submit.prevent="submit">
    <label>Nome do treinador
      <input v-model="form.coach" required maxlength="40" pattern=".*\S.*" autocomplete="name" />
    </label>
    <label>Liga
      <select v-model="form.leagueId" required>
        <option value="" disabled>Escolha a liga</option>
        <option v-for="l in leagues" :key="l.id" :value="l.id">{{ l.name }}</option>
      </select>
    </label>
    <label>Clube
      <select v-model="form.club" required :disabled="!form.leagueId">
        <option value="" disabled>Escolha o clube</option>
        <option v-for="c in clubs" :key="c">{{ c }}</option>
      </select>
    </label>
    <fieldset>
      <legend>Dificuldade</legend>
      <label v-for="d in difficulties" :key="d.id" class="choice">
        <input v-model="form.difficultyId" type="radio" :value="d.id" />
        {{ d.name }}: {{ formatEuros(d.budget) }}
      </label>
    </fieldset>
    <button type="submit">Começar carreira</button>
  </form>
</template>

<style scoped>
form, label:not(.choice) { display: grid; gap: .4rem; }
form { gap: 1rem; }
input:not([type='radio']), select { padding: .6rem; font: inherit; }
fieldset { border: 1px solid var(--line); }
.choice { display: block; padding: .3rem 0; }
</style>
