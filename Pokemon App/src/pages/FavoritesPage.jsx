import { useState, useEffect } from 'react';
import { getFavorites } from '../utils/helpers';
import { getPokemonById } from '../services/pokeapi';
import PokemonCard from '../components/PokemonCard';
import { SkeletonCard } from '../components/Loader';
import './FavoritesPage.css';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ids = getFavorites();
    if (!ids.length) { setLoading(false); return; }
    Promise.all(ids.map(id => getPokemonById(id)))
      .then(data => { setFavorites(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="favorites-page">
      <div className="favorites-header">
        <h1>Favorites</h1>
        <p>Your saved Pokémon collection</p>
      </div>
      {loading ? (
        <div className="pokemon-grid">
          {[...Array(4)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : favorites.length === 0 ? (
        <div className="empty-favs">
          <span>♡</span>
          <p>No favorites yet</p>
          <a href="/search">Browse Pokémon to add favorites</a>
        </div>
      ) : (
        <div className="pokemon-grid">
          {favorites.map(p => <PokemonCard key={p.id} pokemon={p} />)}
        </div>
      )}
    </div>
  );
}
