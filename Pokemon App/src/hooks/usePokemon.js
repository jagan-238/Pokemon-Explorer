import { useState, useEffect, useCallback, useRef } from 'react';
import { getPokemonDetails } from '../services/pokeapi';

export const usePokemon = (nameOrId) => {
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!nameOrId) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    getPokemonDetails(nameOrId)
      .then(data => { if (!cancelled) { setPokemon(data); setLoading(false); } })
      .catch(err => { if (!cancelled) { setError(err.message); setLoading(false); } });
    return () => { cancelled = true; };
  }, [nameOrId]);

  return { pokemon, loading, error };
};

export const useDebounce = (value, delay = 400) => {
  const [debouncedValue, setDebouncedValue] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debouncedValue;
};
