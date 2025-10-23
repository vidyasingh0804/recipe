"use client";

import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import RecipeCard from "../components/RecipeCard";
import FavoritesBar from "../components/FavoritesBar";
import CategoryFilter from "../components/CategoryFilter";

const API_BASE = "https://www.themealdb.com/api/json/v1/1/";

export default function HomePage() {
    const [recipes, setRecipes] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [lastSearch, setLastSearch] = useState("");
    const [selectedCategory, setSelectedCategory] = useState(null);

    useEffect(() => {
        const savedSearch = localStorage.getItem("last-search");
        if (savedSearch) {
            setLastSearch(savedSearch);
        }
    }, []);

    const searchRecipes = async (query) => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch(`${API_BASE}search.php?s=${encodeURIComponent(query)}`);
            const data = await response.json();

            if (data.meals) {
                setRecipes(data.meals);
                setLastSearch(query);
                localStorage.setItem("last-search", query);
            } else {
                setRecipes([]);
                setError("No recipes found. Try a different search term.");
            }
        } catch (err) {
            setError("Failed to fetch recipes. Please try again.");
            console.error("Search error:", err);
        } finally {
            setLoading(false);
        }
    };

    const getRandomRecipe = async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch(`${API_BASE}random.php`);
            const data = await response.json();

            if (data.meals && data.meals[0]) {
                setRecipes([data.meals[0]]);
                setLastSearch("Random Recipe");
                setSelectedCategory(null);
            } else {
                setError("Failed to get random recipe. Please try again.");
            }
        } catch (err) {
            setError("Failed to fetch random recipe. Please try again.");
            console.error("Random recipe error:", err);
        } finally {
            setLoading(false);
        }
    };

    const filterByCategory = async (category) => {
        setSelectedCategory(category);
        setLoading(true);
        setError(null);

        try {
            if (!category) {
                setRecipes([]);
                setLastSearch("");
                setLoading(false);
                return;
            }

            const response = await fetch(`${API_BASE}filter.php?c=${encodeURIComponent(category)}`);
            const data = await response.json();

            if (data.meals) {
                setRecipes(data.meals);
                setLastSearch(`Category: ${category}`);
                localStorage.setItem("last-search", `Category: ${category}`);
            } else {
                setRecipes([]);
                setError(`No recipes found in ${category} category.`);
            }
        } catch (err) {
            setError("Failed to fetch recipes by category. Please try again.");
            console.error("Category filter error:", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-7xl mx-auto">
            <FavoritesBar />

            <SearchBar onSearch={searchRecipes} onRandom={getRandomRecipe} loading={loading} />

            <CategoryFilter onCategorySelect={filterByCategory} selectedCategory={selectedCategory} />

            {lastSearch && (
                <div className="mb-6">
                    <h2 className="text-2xl font-semibold text-gray-800">
                        {lastSearch === "Random Recipe" ? "Random Recipe" : `Results for "${lastSearch}"`}
                    </h2>
                    <p className="text-gray-600">
                        {recipes.length} recipe{recipes.length !== 1 ? "s" : ""} found
                    </p>
                </div>
            )}

            {loading && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="bg-white rounded-lg shadow-md overflow-hidden">
                            <div className="skeleton h-48 w-full"></div>
                            <div className="p-4">
                                <div className="skeleton h-6 w-3/4 mb-2"></div>
                                <div className="skeleton h-4 w-1/2"></div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {error && (
                <div className="text-center py-12">
                    <div className="text-red-500 text-lg mb-4">⚠️ {error}</div>
                    <p className="text-gray-600">
                        Try searching for vegetarian dishes like "dal", "curry", "pasta", "rice", or "dessert"
                    </p>
                </div>
            )}

            {!loading && !error && recipes.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {recipes.map((recipe) => (
                        <RecipeCard key={recipe.idMeal} recipe={recipe} />
                    ))}
                </div>
            )}

            {!loading && !error && recipes.length === 0 && lastSearch && (
                <div className="text-center py-12">
                    <div className="text-gray-500 text-lg mb-4">🔍 No recipes found</div>
                    <p className="text-gray-600">
                        Try searching for vegetarian dishes like "dal", "curry", "pasta", "rice", or "dessert"
                    </p>
                </div>
            )}

            {!loading && !error && recipes.length === 0 && !lastSearch && (
                <div className="text-center py-12">
                    <div className="text-gray-500 text-lg mb-4">🍽️ Welcome to Recipe Finder!</div>
                    <p className="text-gray-600 mb-6">
                        Search for vegetarian-friendly recipes by name or try our random recipe feature to
                        discover something new.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                        <div className="p-4 bg-white rounded-lg shadow-sm">
                            <div className="text-2xl mb-2">🔍</div>
                            <h3 className="font-semibold mb-1">Search</h3>
                            <p className="text-sm text-gray-600">Find recipes by name</p>
                        </div>
                        <div className="p-4 bg-white rounded-lg shadow-sm">
                            <div className="text-2xl mb-2">🎲</div>
                            <h3 className="font-semibold mb-1">Random</h3>
                            <p className="text-sm text-gray-600">Discover new recipes</p>
                        </div>
                        <div className="p-4 bg-white rounded-lg shadow-sm">
                            <div className="text-2xl mb-2">❤️</div>
                            <h3 className="font-semibold mb-1">Favorites</h3>
                            <p className="text-sm text-gray-600">Save your favorites</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
