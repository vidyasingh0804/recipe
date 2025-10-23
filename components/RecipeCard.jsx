'use client';

import Link from 'next/link';
import { Heart, Clock, MapPin } from 'lucide-react';
import { addToFavorites, removeFromFavorites, isFavorite } from '../lib/favorites';
import { useState, useEffect } from 'react';

export default function RecipeCard({ recipe }) {
  const [isFav, setIsFav] = useState(false);

  useEffect(() => {
    setIsFav(isFavorite(recipe.idMeal));
  }, [recipe.idMeal]);

  const handleFavoriteToggle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isFav) {
      removeFromFavorites(recipe.idMeal);
      setIsFav(false);
    } else {
      addToFavorites(recipe);
      setIsFav(true);
    }
  };

  return (
    <Link href={`/recipe/${recipe.idMeal}`} className="block">
      <div className="recipe-card bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg">
        <div className="relative">
          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
            className="w-full h-48 object-cover"
            loading="lazy"
          />
          <button
            onClick={handleFavoriteToggle}
            className="absolute top-2 right-2 p-2 bg-white/80 rounded-full hover:bg-white transition-colors"
            aria-label={isFav ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart
              className={`w-5 h-5 ${
                isFav ? 'text-red-500 fill-current' : 'text-gray-400'
              }`}
            />
          </button>
        </div>
        
        <div className="p-4">
          <h3 className="font-semibold text-lg text-gray-800 mb-2 line-clamp-2">
            {recipe.strMeal}
          </h3>
          
          <div className="flex items-center gap-4 text-sm text-gray-600">
            {recipe.strCategory && (
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>{recipe.strCategory}</span>
              </div>
            )}
            {recipe.strArea && (
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{recipe.strArea}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
