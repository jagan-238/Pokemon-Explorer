import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import PokemonCard from '../components/PokemonCard';
import { SkeletonCard } from '../components/Loader';
import { getAllPokemon, getPokemonById } from '../services/pokeapi';
import { typeColors } from '../utils/helpers';
import { useDebounce } from '../hooks/usePokemon';
import './SearchPage.css';

const PAGE_SIZE = 24;
const TYPE_LIST = Object.keys(typeColors);

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [allPokemon, setAllPokemon] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [displayed, setDisplayed] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [cardLoading, setCardLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedType, setSelectedType] = useState('');
  const [localQuery, setLocalQuery] = useState(query);
  const debouncedQuery = useDebounce(localQuery, 350);

  useEffect(() => {
    getAllPokemon(1010).then(data => {
      setAllPokemon(data);
      setLoading(false);
    }).catch(() => { setError('Failed to load Pokémon list'); setLoading(false); });
  }, []);

  useEffect(() => {
    if (!allPokemon.length) return;
    const q = debouncedQuery.toLowerCase();
    const result = allPokemon.filter(p => !q || p.name.includes(q));
    setFiltered(result);
    setPage(1);
  }, [debouncedQuery, allPokemon]);

  const [cards, setCards] = useState([]);
  const [cardType, setCardType] = useState('');

  useEffect(() => {
    if (!filtered.length && !loading) { setCards([]); return; }
    setCardLoading(true);
    const slice = filtered.slice(0, page * PAGE_SIZE);
    Promise.all(slice.map(p => getPokemonById(p.name)))
      .then(data => {
        const byType = selectedType ? data.filter(p => p.types.some(t => t.type.name === selectedType)) : data;
        setCards(byType);
        setCardLoading(false);
      })
      .catch(() => setCardLoading(false));
  }, [filtered, page, selectedType]);

  const handleSearch = (val) => {
    setLocalQuery(val);
    setSearchParams(val ? { q: val } : {});
  };

  const loadMore = () => setPage(p => p + 1);
  const hasMore = filtered.length > page * PAGE_SIZE;

  return (
    <div className="search-page">
      <div className="search-page-header">
        <h1>Browse Pokémon</h1>
        <SearchBar initialValue={localQuery} onSearch={handleSearch} placeholder="Filter by name…" />
      </div>

      <div className="type-filters">
        <button
          className={`type-filter-btn ${!selectedType ? 'active' : ''}`}
          onClick={() => setSelectedType('')}
        >All</button>
        {TYPE_LIST.map(type => (
          <button
            key={type}
            className={`type-filter-btn ${selectedType === type ? 'active' : ''}`}
            style={selectedType === type ? { background: typeColors[type].bg, color: '#fff' } : {}}
            onClick={() => setSelectedType(selectedType === type ? '' : type)}
          >{type}</button>
        ))}
      </div>

      <div className="search-meta">
        {!loading && (
          <span>{cards.length} Pokémon{debouncedQuery && ` matching "${debouncedQuery}"`}{selectedType && ` · type: ${selectedType}`}</span>
        )}
      </div>

      {error && <p className="error-text">{error}</p>}

      {loading ? (
        <div className="pokemon-grid">
          {[...Array(12)].map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : cards.length === 0 ? (
        <div className="no-results">
          <span className="no-results-icon">◉</span>
          <p>No Pokémon found{debouncedQuery && ` for "${debouncedQuery}"`}</p>
          <button onClick={() => { setLocalQuery(''); setSelectedType(''); setSearchParams({}); }}>
            Clear filters
          </button>
        </div>
      ) : (
        <>
          <div className="pokemon-grid">
            {cards.map(p => <PokemonCard key={p.id} pokemon={p} />)}
            {cardLoading && [...Array(6)].map((_, i) => <SkeletonCard key={`sk-${i}`} />)}
          </div>
          {hasMore && !cardLoading && (
            <div className="load-more-wrap">
              <button className="load-more-btn" onClick={loadMore}>Load More</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
