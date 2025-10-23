'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, Heart, Clock, MapPin, Users, ExternalLink } from 'lucide-react';
import { addToFavorites, removeFromFavorites, isFavorite } from '../../../lib/favorites';

const API_BASE = 'https://www.themealdb.com/api/json/v1/1/';

export default function RecipeDetailsPage({ params }) {
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await fetch(`${API_BASE}lookup.php?i=${params.id}`);
        const data = await response.json();
        
        if (data.meals && data.meals[0]) {
          const recipeData = data.meals[0];
          setRecipe(recipeData);
          setIsFav(isFavorite(recipeData.idMeal));
        } else {
          setError('Recipe not found');
        }
      } catch (err) {
        setError('Failed to fetch recipe details');
        console.error('Recipe fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [params.id]);

  const handleFavoriteToggle = () => {
    if (isFav) {
      removeFromFavorites(recipe.idMeal);
      setIsFav(false);
    } else {
      addToFavorites(recipe);
      setIsFav(true);
    }
  };

  const getIngredients = (recipe) => {
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ingredient = recipe[`strIngredient${i}`];
      const measure = recipe[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push({
          ingredient: ingredient.trim(),
          measure: measure ? measure.trim() : ''
        });
      }
    }
    return ingredients;
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <div className="skeleton h-8 w-32"></div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="skeleton h-96 w-full rounded-lg"></div>
          </div>
          <div>
            <div className="skeleton h-8 w-3/4 mb-4"></div>
            <div className="skeleton h-4 w-1/2 mb-6"></div>
            <div className="space-y-3">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="skeleton h-4 w-full"></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto text-center py-12">
        <div className="text-red-500 text-lg mb-4">⚠️ {error}</div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Search
        </Link>
      </div>
    );
  }

  if (!recipe) return null;

  const ingredients = getIngredients(recipe);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-500 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Search
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recipe Image */}
        <div>
          <div className="relative">
            <img
              src={recipe.strMealThumb}
              alt={recipe.strMeal}
              className="w-full h-96 object-cover rounded-lg shadow-lg"
            />
            <button
              onClick={handleFavoriteToggle}
              className="absolute top-4 right-4 p-3 bg-white/90 rounded-full hover:bg-white transition-colors shadow-md"
              aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
            >
              <Heart
                className={`w-6 h-6 ${
                  isFav ? 'text-red-500 fill-current' : 'text-gray-400'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Recipe Info */}
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            {recipe.strMeal}
          </h1>

          <div className="flex flex-wrap gap-4 mb-6">
            {recipe.strCategory && (
              <div className="flex items-center gap-2 text-gray-600">
                <Clock className="w-5 h-5" />
                <span className="font-medium">{recipe.strCategory}</span>
              </div>
            )}
            {recipe.strArea && (
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-5 h-5" />
                <span className="font-medium">{recipe.strArea}</span>
              </div>
            )}
          </div>

          {recipe.strSource && (
            <div className="mb-6">
              <a
                href={recipe.strSource}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary-500 hover:text-primary-600 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                View Original Recipe
              </a>
            </div>
          )}

          {/* Ingredients */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Ingredients</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ingredients.map((item, index) => (
                <div key={index} className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                  <div className="w-2 h-2 bg-primary-500 rounded-full"></div>
                  <span className="text-gray-700">
                    {item.measure && `${item.measure} `}
                    {item.ingredient}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Instructions</h2>
        <div className="prose max-w-none">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {recipe.strInstructions}
            </p>
          </div>
        </div>
      </div>

      {/* YouTube Video */}
      {recipe.strYoutube && (
        <div className="mt-8">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Video Tutorial</h2>
          <div className="aspect-video">
            <iframe
              src={recipe.strYoutube.replace('watch?v=', 'embed/')}
              title={`${recipe.strMeal} - Video Tutorial`}
              className="w-full h-full rounded-lg shadow-lg"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}
