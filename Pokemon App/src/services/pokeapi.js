import axios from 'axios';

const BASE_URL = 'https://pokeapi.co/api/v2';
const api = axios.create({ baseURL: BASE_URL });

export const getAllPokemon = async (limit = 1000) => {
  const { data } = await api.get(`/pokemon?limit=${limit}`);
  return data.results;
};

export const getPokemonByName = async (name) => {
  const { data } = await api.get(`/pokemon/${name.toLowerCase()}`);
  return data;
};

export const getPokemonById = async (id) => {
  const { data } = await api.get(`/pokemon/${id}`);
  return data;
};

export const getPokemonSpecies = async (id) => {
  try {
    const { data } = await api.get(`/pokemon-species/${id}`);
    return data;
  } catch {
    return null;
  }
};

export const searchPokemon = async (query) => {
  const all = await getAllPokemon(1010);
  return all.filter(p => p.name.includes(query.toLowerCase()));
};

export const getPokemonDetails = async (nameOrId) => {
  const { data } = await api.get(`/pokemon/${nameOrId}`);
  return data;
};
