export const typeColors = {
  normal: { bg: '#A8A878', light: '#f5f5e8' },
  fire: { bg: '#F08030', light: '#fff3e0' },
  water: { bg: '#6890F0', light: '#e8eeff' },
  electric: { bg: '#F8D030', light: '#fffde7' },
  grass: { bg: '#78C850', light: '#e8f5e9' },
  ice: { bg: '#98D8D8', light: '#e0f7fa' },
  fighting: { bg: '#C03028', light: '#fce4ec' },
  poison: { bg: '#A040A0', light: '#f3e5f5' },
  ground: { bg: '#E0C068', light: '#fff8e1' },
  flying: { bg: '#A890F0', light: '#ede7f6' },
  psychic: { bg: '#F85888', light: '#fce4ec' },
  bug: { bg: '#A8B820', light: '#f9fbe7' },
  rock: { bg: '#B8A038', light: '#fff8e1' },
  ghost: { bg: '#705898', light: '#ede7f6' },
  dragon: { bg: '#7038F8', light: '#ede7f6' },
  dark: { bg: '#705848', light: '#efebe9' },
  steel: { bg: '#B8B8D0', light: '#eceff1' },
  fairy: { bg: '#EE99AC', light: '#fce4ec' },
};

export const statColors = {
  hp: '#FF5959',
  attack: '#F5AC78',
  defense: '#FAE078',
  'special-attack': '#9DB7F5',
  'special-defense': '#A7DB8D',
  speed: '#FA92B2',
};

export const statLabels = {
  hp: 'HP',
  attack: 'ATK',
  defense: 'DEF',
  'special-attack': 'SP.ATK',
  'special-defense': 'SP.DEF',
  speed: 'SPD',
};

export const getDailyPokemon = () => {
  const today = new Date().toDateString();
  const stored = localStorage.getItem('daily_pokemon');
  if (stored) {
    const parsed = JSON.parse(stored);
    if (parsed.date === today) return parsed.id;
  }
  const id = Math.floor(Math.random() * 1010) + 1;
  localStorage.setItem('daily_pokemon', JSON.stringify({ date: today, id }));
  return id;
};

export const formatName = (name) =>
  name.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

export const padId = (id) => String(id).padStart(4, '0');

export const getFavorites = () => {
  try { return JSON.parse(localStorage.getItem('favorites') || '[]'); }
  catch { return []; }
};

export const toggleFavorite = (id) => {
  const favs = getFavorites();
  const updated = favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id];
  localStorage.setItem('favorites', JSON.stringify(updated));
  return updated;
};
