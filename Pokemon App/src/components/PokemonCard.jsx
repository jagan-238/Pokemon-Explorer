import { Link } from 'react-router-dom';
import { typeColors, formatName, padId, getFavorites, toggleFavorite } from '../utils/helpers';
import { useState } from 'react';
import './PokemonCard.css';

export default function PokemonCard({ pokemon, featured = false }) {
  const [isFav, setIsFav] = useState(() => getFavorites().includes(pokemon.id));

  const primaryType = pokemon.types[0].type.name;
  const colors = typeColors[primaryType] || typeColors.normal;
  const sprite = pokemon.sprites?.other?.['official-artwork']?.front_default
    || pokemon.sprites?.front_default;

  const handleFav = (e) => {
    e.preventDefault();
    const updated = toggleFavorite(pokemon.id);
    setIsFav(updated.includes(pokemon.id));
  };

  return (
    <Link
      to={`/pokemon/${pokemon.id}`}
      className={`poke-card ${featured ? 'featured' : ''}`}
      style={{ '--type-color': colors.bg, '--type-light': colors.light }}
    >
      <div className="poke-card-header">
        <span className="poke-card-id">#{padId(pokemon.id)}</span>
        <button className={`poke-fav ${isFav ? 'active' : ''}`} onClick={handleFav} title="Favorite">
          {isFav ? '♥' : '♡'}
        </button>
      </div>

      <div className="poke-card-img-wrap">
        <div className="poke-card-circle" />
        {sprite ? (
          <img className="poke-card-img" src={sprite} alt={pokemon.name} loading="lazy" />
        ) : (
          <div className="poke-card-no-img">?</div>
        )}
      </div>

      <div className="poke-card-body">
        <h3 className="poke-card-name">{formatName(pokemon.name)}</h3>
        <div className="poke-card-types">
          {pokemon.types.map(t => (
            <span
              key={t.type.name}
              className="poke-type-badge"
              style={{ background: typeColors[t.type.name]?.bg || '#aaa' }}
            >
              {t.type.name}
            </span>
          ))}
        </div>
        {featured && (
          <div className="poke-card-stats-preview">
            {pokemon.stats.slice(0, 3).map(s => (
              <div key={s.stat.name} className="mini-stat">
                <span className="mini-stat-label">{s.stat.name.replace('special-', 'sp.')}</span>
                <div className="mini-stat-bar">
                  <div className="mini-stat-fill" style={{ width: `${Math.min(s.base_stat, 150) / 150 * 100}%`, background: colors.bg }} />
                </div>
                <span className="mini-stat-val">{s.base_stat}</span>
              </div>
            ))}
          </div>
        )}
        <span className="poke-card-cta">View Details →</span>
      </div>
    </Link>
  );
}
