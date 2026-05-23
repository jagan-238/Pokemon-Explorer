import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './SearchBar.css';

export default function SearchBar() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (search.trim() === '') {
      return;
    }

    navigate(`/search?q=${search}`);
  }

  return (
    <form className="searchbar-form" onSubmit={handleSubmit}>
      <div className="searchbar-wrapper">
        <input
          type="text"
          placeholder="Search Pokémon..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="searchbar-input"
        />

        <button type="submit" className="searchbar-btn">
          Search
        </button>
      </div>
    </form>
  );
}