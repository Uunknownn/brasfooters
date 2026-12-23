<template>
  <nav>
    <strong>Brasfooters</strong>
    <RouterLink to="/">Club</RouterLink>
    <RouterLink to="/squad">Squad</RouterLink>
    <RouterLink to="/match">Match</RouterLink>
  </nav>
</template>

<style scoped>
nav { display: flex; flex-wrap: wrap; gap: 1.25rem; padding: 1rem; background: var(--pitch); color: var(--chalk); }
strong { margin-right: auto; }
a { color: inherit; text-decoration: none; }
a.router-link-active { border-bottom: 3px solid var(--flag); }
</style>
