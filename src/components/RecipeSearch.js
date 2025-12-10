import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { API_KEY } from '../config'; 

function RecipeSearch() {
  const [query, setQuery] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleInputChange = (e) => {
    setQuery(e.target.value);
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query) return;

    setLoading(true);
    setError(null);
    try {
      const url = `https://api.spoonacular.com/recipes/complexSearch?apiKey=${API_KEY}&query=${query}&number=10`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setRecipes(data.results || []);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Failed to fetch recipes. Please check your API key and connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="search-container">
      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Search for a recipe (e.g., pasta)"
          value={query}
          onChange={handleInputChange}
        />
        <button type="submit" disabled={loading}>
          {loading ? '...Searching' : 'Search'}
        </button>
      </form>

      {error && <p style={{ color: 'red' }}>Error: {error}</p>}
      
      <div className="recipe-list">
        {recipes.map((recipe) => (
          <div key={recipe.id} className="recipe-card">
            <Link to={`/recipe/${recipe.id}`}>
              <h3>{recipe.title}</h3>
              <img src={recipe.image} alt={recipe.title} width="200" />
            </Link>
          </div>
        ))}
        {recipes.length === 0 && !loading && query && !error && (
            <p>No results found.</p>
        )}
      </div>
    </div>
  );
}

export default RecipeSearch;