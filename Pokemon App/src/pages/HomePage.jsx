import { useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar';
import PokemonCard from '../components/PokemonCard';
import { SkeletonCard } from '../components/Loader';
import { getPokemonById } from '../services/pokeapi';
import { getDailyPokemon } from '../utils/helpers';
import './HomePage.css';

export default function HomePage() {
  const [dailyPokemon, setDailyPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const id = getDailyPokemon();
    getPokemonById(id)
      .then(data => { setDailyPokemon(data); setLoading(false); })
      .catch(() => { setError('Failed to load daily Pokémon'); setLoading(false); });
  }, []);

  return (
    <div className="home-page">
      <section className="hero">
        <div className="hero-bg">
          {[...Array(6)].map((_, i) => (
            <div key={i} className={`hero-orb orb-${i + 1}`} />
          ))}
        </div>
        <div className="hero-content">
          <p className="hero-eyebrow">The Ultimate</p>
          <h1 className="hero-title">
            Pokémon
            <span className="hero-title-accent">Database</span>
          </h1>
          <p className="hero-sub">Search, explore and collect data on all 1,010+ Pokémon</p>
          <SearchBar />
          <div className="hero-hints">
            <span>Try:</span>
            {['charizard', 'pikachu', 'mewtwo', 'gengar'].map(name => (
              <a key={name} href={`/pokemon/${name}`} className="hint-tag">{name}</a>
            ))}
          </div>
        </div>
      </section>

      <section className="daily-section">
        <div className="section-header">
          <span className="section-badge">✦ Daily</span>
          <h2 className="section-title">Pokémon of the Day</h2>
          <p className="section-sub">A new companion every day — refreshes at midnight</p>
        </div>
        <div className="daily-card-wrap">
          {loading && <SkeletonCard />}
          {error && <p className="error-text">{error}</p>}
          {dailyPokemon && <PokemonCard pokemon={dailyPokemon} featured />}
        </div>
      </section>

      <section className="browse-cta">
        <div className="cta-inner">
          <h3>Explore the full Pokédex</h3>
          <p>Browse all generations, filter by type, and discover new favourites</p>
          <a href="/search" className="cta-btn">Browse All Pokémon →</a>
        </div>
      </section>
    </div>
  );
}
