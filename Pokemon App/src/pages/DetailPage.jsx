import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getPokemonById, getPokemonSpecies } from '../services/pokeapi';
import { typeColors, statColors, statLabels, formatName, padId, getFavorites, toggleFavorite } from '../utils/helpers';
import { PageLoader } from '../components/Loader';
import './DetailPage.css';

export default function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [pokemon, setPokemon] = useState(null);
  const [species, setSpecies] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFav, setIsFav] = useState(false);
  const [activeTab, setActiveTab] = useState('stats');

  useEffect(() => {
    setLoading(true);
    setError(null);
    getPokemonById(id)
      .then(async (data) => {
        setPokemon(data);
        setIsFav(getFavorites().includes(data.id));
        const spec = await getPokemonSpecies(data.id);
        setSpecies(spec);
        setLoading(false);
      })
      .catch(() => { setError('Pokémon not found'); setLoading(false); });
  }, [id]);

  const handleFav = () => {
    const updated = toggleFavorite(pokemon.id);
    setIsFav(updated.includes(pokemon.id));
  };

  if (loading) return <PageLoader text="Fetching Pokémon data…" />;
  if (error) return (
    <div className="detail-error">
      <span>◉</span>
      <p>{error}</p>
      <button onClick={() => navigate(-1)}>Go back</button>
    </div>
  );

  const primaryType = pokemon.types[0].type.name;
  const colors = typeColors[primaryType] || typeColors.normal;
  const artwork = pokemon.sprites?.other?.['official-artwork']?.front_default;
  const flavorText = species?.flavor_text_entries?.find(e => e.language.name === 'en')?.flavor_text?.replace(/\f/g, ' ') || '';
  const genus = species?.genera?.find(g => g.language.name === 'en')?.genus || '';

  return (
    <div className="detail-page" style={{ '--type-color': colors.bg, '--type-light': colors.light }}>
      <button className="detail-back" onClick={() => navigate(-1)}>← Back</button>

      <div className="detail-hero">
        <div className="detail-hero-bg">
          <div className="detail-blob" />
          <div className="detail-pokeball-bg">◎</div>
        </div>

        <div className="detail-hero-info">
          <div className="detail-id">#{padId(pokemon.id)}</div>
          <h1 className="detail-name">{formatName(pokemon.name)}</h1>
          {genus && <p className="detail-genus">{genus}</p>}
          <div className="detail-types">
            {pokemon.types.map(t => (
              <span key={t.type.name} className="poke-type-badge"
                style={{ background: typeColors[t.type.name]?.bg || '#aaa' }}>
                {t.type.name}
              </span>
            ))}
          </div>
          {flavorText && <p className="detail-flavor">"{flavorText}"</p>}
          <button className={`detail-fav-btn ${isFav ? 'active' : ''}`} onClick={handleFav}>
            {isFav ? '♥ Saved to Favorites' : '♡ Add to Favorites'}
          </button>
        </div>

        <div className="detail-hero-img">
          {artwork ? (
            <img src={artwork} alt={pokemon.name} className="detail-artwork" />
          ) : (
            <img src={pokemon.sprites?.front_default} alt={pokemon.name} className="detail-artwork" />
          )}
        </div>
      </div>

      <div className="detail-quick-stats">
        {[
          { label: 'Height', value: `${(pokemon.height / 10).toFixed(1)} m` },
          { label: 'Weight', value: `${(pokemon.weight / 10).toFixed(1)} kg` },
          { label: 'Base XP', value: pokemon.base_experience ?? '—' },
          { label: 'Abilities', value: pokemon.abilities.length },
        ].map(({ label, value }) => (
          <div key={label} className="quick-stat">
            <span className="quick-stat-val">{value}</span>
            <span className="quick-stat-label">{label}</span>
          </div>
        ))}
      </div>

      <div className="detail-tabs">
        {['stats', 'abilities', 'moves'].map(tab => (
          <button
            key={tab}
            className={`detail-tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >{tab.charAt(0).toUpperCase() + tab.slice(1)}</button>
        ))}
      </div>

      <div className="detail-tab-content">
        {activeTab === 'stats' && (
          <div className="stats-grid">
            {pokemon.stats.map(s => {
              const pct = Math.min(s.base_stat, 200) / 200 * 100;
              const color = statColors[s.stat.name] || colors.bg;
              return (
                <div key={s.stat.name} className="stat-row">
                  <span className="stat-label">{statLabels[s.stat.name] || s.stat.name}</span>
                  <span className="stat-value">{s.base_stat}</span>
                  <div className="stat-bar-track">
                    <div className="stat-bar-fill" style={{ width: `${pct}%`, background: color }} />
                  </div>
                </div>
              );
            })}
            <div className="stat-row total-row">
              <span className="stat-label">TOTAL</span>
              <span className="stat-value">{pokemon.stats.reduce((a, s) => a + s.base_stat, 0)}</span>
              <div className="stat-bar-track">
                <div className="stat-bar-fill" style={{ width: `${Math.min(pokemon.stats.reduce((a,s)=>a+s.base_stat,0), 800) / 800 * 100}%`, background: colors.bg }} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'abilities' && (
          <div className="abilities-grid">
            {pokemon.abilities.map(a => (
              <div key={a.ability.name} className={`ability-card ${a.is_hidden ? 'hidden' : ''}`}>
                <span className="ability-name">{formatName(a.ability.name)}</span>
                {a.is_hidden && <span className="ability-tag">Hidden</span>}
              </div>
            ))}
          </div>
        )}

        {activeTab === 'moves' && (
          <div className="moves-grid">
            {pokemon.moves.slice(0, 60).map(m => (
              <span key={m.move.name} className="move-tag">{formatName(m.move.name)}</span>
            ))}
            {pokemon.moves.length > 60 && (
              <span className="move-more">+{pokemon.moves.length - 60} more moves</span>
            )}
          </div>
        )}
      </div>

      <div className="detail-sprites">
        <h3>Sprites</h3>
        <div className="sprites-row">
          {[
            { src: pokemon.sprites.front_default, label: 'Default' },
            { src: pokemon.sprites.back_default, label: 'Back' },
            { src: pokemon.sprites.front_shiny, label: 'Shiny' },
            { src: pokemon.sprites.back_shiny, label: 'Shiny Back' },
          ].filter(s => s.src).map(s => (
            <div key={s.label} className="sprite-item">
              <img src={s.src} alt={s.label} />
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
