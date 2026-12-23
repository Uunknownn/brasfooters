// Gera os elencos a partir da base pública (futebol masculino, valores Transfermarkt):
// https://github.com/pentecdw/linha-de-fundo-brasileirao
// Uso: node scripts/build-data.mjs
import { writeFileSync } from 'node:fs'
import { leagues } from '../src/modules/career/data/leagues.js'

const URL = 'https://raw.githubusercontent.com/pentecdw/linha-de-fundo-brasileirao/main/assets/data.js'
const source = await (await fetch(URL)).text()
const D = JSON.parse(source.slice(source.indexOf('{'), source.lastIndexOf('}') + 1))

const COUNTRY = { br: 'BRA', en: 'GB', es: 'ES', fr: 'FR', it: 'IT' }
const CODE = { br: ['BRA1', 'BRA2'], en: ['GB1'], es: ['ES1'], fr: ['FR1'], it: ['IT1'] }
const POS = { G: 'GOL', D: 'DEF', M: 'MEI', F: 'ATA' }
// Nomes do jogo que diferem dos nomes oficiais da base.
const ALIAS = {
  Rennes: 'Rennais',
  Barcelona: 'FC Barcelona',
  'Athletico-PR': 'Paranaense', 'Atlético-MG': 'Atlético Mineiro', Bragantino: 'Bragantino', Vasco: 'Vasco da Gama',
  Vitória: 'Esporte Clube Vitória', Grêmio: 'Porto Alegrense', Santos: 'Santos FC', Brighton: 'Brighton',
  Betis: 'Betis', Celta: 'Celta', 'Deportivo La Coruña': 'Coruña', Espanyol: 'Espanyol', Alavés: 'Alavés',
  Lyon: 'Olympique Lyon', 'Olympique de Marseille': 'Marseille', 'Paris Saint-Germain': 'Paris Saint-Germain',
  Strasbourg: 'Strasbourg', Toulouse: 'Toulouse', 'Inter de Milão': 'Inter Milan', Milan: 'AC Milan',
  Roma: 'AS Roma', Napoli: 'Napoli', Fluminense: 'Fluminense',
}
const norm = (s) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
const seed = (id) => [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7)
const value = (t) => Math.max(500_000, Math.round((2_000_000 * 1.22 ** (t - 70)) / 10_000) * 10_000)

const squadOf = (team) =>
  D.players
    .filter((p) => p.team_id === team.id && p.overall && POS[p.position])
    .sort((a, b) => b.overall - a.overall)
    .slice(0, 30)
    .map((p) => {
      const h = seed(p.id)
      const pos = POS[p.position]
      return { n: p.name, p: pos, t: p.overall, e: pos === 'GOL' ? 30 : 48 + (h % 47), v: value(p.overall), s: h % 3 === 0 ? 1 : 0 }
    })

const market = {}
const used = new Set()
for (const league of leagues) {
  for (const club of league.clubs) {
    const wanted = norm(ALIAS[club] ?? club)
    const found = D.teams.filter((t) => CODE[league.id].includes(t.league_id) && norm(t.name).includes(wanted))
    if (found.length !== 1) { console.error('SEM PAR', club, '|', found.map((t) => t.name).join(', ')); process.exitCode = 1; continue }
    used.add(found[0].id)
    market[club] = squadOf(found[0])
    if (market[club].length < 18) console.warn('elenco curto:', club, market[club].length)
  }
}

const countries = Object.fromEntries(D.leagues.map((l) => [l.id, l.country]))
const world = D.teams
  .filter((t) => !used.has(t.id))
  .map((t) => ({ club: t.name, country: countries[t.league_id], players: squadOf(t) }))
const home = Object.fromEntries(Object.entries(COUNTRY).map(([id, c]) => [id, countries[CODE[id][0]] ?? c]))

const save = (path, data) => writeFileSync(new globalThis.URL(path, import.meta.url), JSON.stringify(data))
save('../src/modules/career/data/realPlayers.json', market)
save('../src/modules/transfer/data/world.json', { date: D.fetched_at_utc.slice(0, 10), home, world })
console.log(Object.keys(market).length, 'clubes;', world.length, 'internacionais;', world.reduce((s, c) => s + c.players.length, 0))
