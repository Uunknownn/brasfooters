// Série A 2027 (Brasil) e temporada 2026/27 (Europa)
const list = (s) => s.split('|')
export const leagues = [
  { id: 'br', name: 'Brasileirão Série A', clubs: list('Athletico-PR|Atlético-MG|Bahia|Bragantino|Corinthians|Coritiba|Cruzeiro|Flamengo|Fluminense|Fortaleza|Grêmio|Juventude|Mirassol|Novorizontino|Palmeiras|Santos|São Paulo|Vasco|Vila Nova|Vitória') },
  { id: 'en', name: 'Premier League (Inglaterra)', clubs: list('Arsenal|Aston Villa|Bournemouth|Brentford|Brighton|Chelsea|Coventry City|Crystal Palace|Everton|Fulham|Hull City|Ipswich Town|Leeds United|Liverpool|Manchester City|Manchester United|Newcastle|Nottingham Forest|Sunderland|Tottenham') },
  { id: 'es', name: 'La Liga (Espanha)', clubs: list('Alavés|Athletic Bilbao|Atlético de Madrid|Barcelona|Betis|Celta|Deportivo La Coruña|Elche|Espanyol|Getafe|Levante|Málaga|Osasuna|Racing Santander|Rayo Vallecano|Real Madrid|Real Sociedad|Sevilla|Valencia|Villarreal') },
  { id: 'fr', name: 'Ligue 1 (França)', clubs: list('Angers|Auxerre|Brest|Le Havre|Le Mans|Lens|Lille|Lorient|Lyon|Monaco|Nice|Olympique de Marseille|Paris FC|Paris Saint-Germain|Rennes|Strasbourg|Toulouse|Troyes') },
  { id: 'it', name: 'Série A (Itália)', clubs: list('Atalanta|Bologna|Cagliari|Como|Fiorentina|Frosinone|Genoa|Inter de Milão|Juventus|Lazio|Lecce|Milan|Monza|Napoli|Parma|Roma|Sassuolo|Torino|Udinese|Venezia') },
]
