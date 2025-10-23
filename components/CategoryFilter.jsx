"use client";

import { useState, useEffect } from "react";
import { Filter } from "lucide-react";

const API_BASE = "https://www.themealdb.com/api/json/v1/1/";

export default function CategoryFilter({ onCategorySelect, selectedCategory }) {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    const excludedCategories = ["Beef", "Lamb", "Pork", "Goat"];

    const vegetarianCategories = ["Vegetarian", "Vegan", "Dessert", "Side", "Starter", "Miscellaneous"];

    useEffect(() => {
        const fetchCategories = async () => {
            try {
                const response = await fetch(`${API_BASE}categories.php`);
                const data = await response.json();

                if (data.categories) {
                    const filteredCategories = data.categories.filter(
                        (category) => !excludedCategories.includes(category.strCategory)
                    );

                    const sortedCategories = filteredCategories.sort((a, b) => {
                        const aIsVegetarian = vegetarianCategories.includes(a.strCategory);
                        const bIsVegetarian = vegetarianCategories.includes(b.strCategory);

                        if (aIsVegetarian && !bIsVegetarian) return -1;
                        if (!aIsVegetarian && bIsVegetarian) return 1;
                        return a.strCategory.localeCompare(b.strCategory);
                    });

                    setCategories(sortedCategories);
                }
            } catch (error) {
                console.error("Error fetching categories:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCategories();
    }, []);

    if (loading) {
        return (
            <div className="mb-6">
                <div className="flex items-center gap-2 mb-3">
                    <Filter className="w-5 h-5 text-gray-600" />
                    <span className="font-medium text-gray-700">
                        Filter by Category (Vegetarian-Friendly)
                    </span>
                </div>
                <div className="flex flex-wrap gap-2">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="skeleton h-8 w-20 rounded-full"></div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
                <Filter className="w-5 h-5 text-gray-600" />
                <span className="font-medium text-gray-700">Filter by Category (Vegetarian-Friendly)</span>
            </div>
            <div className="flex flex-wrap gap-2">
                <button
                    onClick={() => onCategorySelect(null)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                        !selectedCategory
                            ? "bg-primary-500 text-white"
                            : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                    }`}
                >
                    All
                </button>
                {categories.map((category) => (
                    <button
                        key={category.strCategory}
                        onClick={() => onCategorySelect(category.strCategory)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                            selectedCategory === category.strCategory
                                ? "bg-primary-500 text-white"
                                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                        }`}
                    >
                        {category.strCategory}
                    </button>
                ))}
            </div>
        </div>
    );
}
