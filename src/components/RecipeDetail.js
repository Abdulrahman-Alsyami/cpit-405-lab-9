import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom'; 
import { API_KEY } from '../config';

function RecipeDetail() {
  const { id } = useParams(); 
  const navigate = useNavigate(); 
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecipeDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const url = `https://api.spoonacular.com/recipes/${id}/information?apiKey=${API_KEY}`;
        const response = await fetch(url);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setRecipe(data);
      } catch (err) {
        console.error("Fetch detail error:", err);
        setError("Failed to load recipe details. Check API Key/ID.");
      } finally {
        setLoading(false);
      }
    };

    fetchRecipeDetails();
    
  }, [id]);

  if (loading) return <h2>...Loading Recipe Details</h2>;
  if (error) return <h2 style={{ color: 'red' }}>{error}</h2>;
  if (!recipe) return <h2>Sorry, recipe not found.</h2>;

  return (
    <div className="recipe-detail">
      <button 
        onClick={() => navigate(-1)} 
        className="back-button" 
        style={{ marginBottom: '20px', padding: '10px 15px' }}
      >
        ← Back to Search
      </button>

      <img src={recipe.image} alt={recipe.title} style={{ maxWidth: '100%', borderRadius: '8px' }} />
      <h2>{recipe.title}</h2>
      
      <h3>Ingredients:</h3>
      <ul>
        {recipe.extendedIngredients.map((ingredient, index) => (
          <li key={index}>{ingredient.original}</li>
        ))}
      </ul>

      <h3>Instructions:</h3>
      <div dangerouslySetInnerHTML={{ __html: recipe.instructions }} />

      <p>Prep Time: {recipe.readyInMinutes} minutes</p>
    </div>
  );
}

export default RecipeDetail;