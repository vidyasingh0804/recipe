"use client";

import { useState, useEffect } from "react";
import { Heart, Trash2, Eye } from "lucide-react";
import Link from "next/link";
import { getFavorites, removeFromFavorites } from "../lib/favorites";

export default function FavoritesBar() {
    const [favorites, setFavorites] = useState([]);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        setFavorites(getFavorites());

        const handleStorageChange = () => {
            setFavorites(getFavorites());
        };

        window.addEventListener("storage", handleStorageChange);
        return () => window.removeEventListener("storage", handleStorageChange);
    }, []);

    const handleRemoveFavorite = (recipeId) => {
        removeFromFavorites(recipeId);
        setFavorites(getFavorites());
    };

    const toggleFavorites = () => {
        setIsOpen(!isOpen);
    };

    if (favorites.length === 0) {
        return (
            <div className="mb-8">
                <button
                    onClick={toggleFavorites}
                    className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                    <Heart className="w-4 h-4" />
                    Favorites (0)
                </button>
            </div>
        );
    }

    return (
        <div className="mb-8">
            <button
                onClick={toggleFavorites}
                className="flex items-center gap-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors mb-4"
            >
                <Heart className="w-4 h-4" />
                Favorites ({favorites.length})
            </button>

            {isOpen && (
                <div className="bg-white rounded-lg shadow-md p-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {favorites.map((recipe) => (
                            <div
                                key={recipe.idMeal}
                                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                            >
                                <img
                                    src={recipe.strMealThumb}
                                    alt={recipe.strMeal}
                                    className="w-12 h-12 object-cover rounded"
                                />
                                <div className="flex-1 min-w-0">
                                    <Link
                                        href={`/recipe/${recipe.idMeal}`}
                                        className="text-sm font-medium text-gray-800 hover:text-primary-500 truncate block"
                                    >
                                        {recipe.strMeal}
                                    </Link>
                                    <p className="text-xs text-gray-500">{recipe.strCategory}</p>
                                </div>
                                <div className="flex gap-1">
                                    <Link
                                        href={`/recipe/${recipe.idMeal}`}
                                        className="p-1 text-gray-400 hover:text-primary-500 transition-colors"
                                        title="View recipe"
                                    >
                                        <Eye className="w-4 h-4" />
                                    </Link>
                                    <button
                                        onClick={() => handleRemoveFavorite(recipe.idMeal)}
                                        className="p-1 text-gray-400 hover:text-red-500 transition-colors"
                                        title="Remove from favorites"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
