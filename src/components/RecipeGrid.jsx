import React from "react";
import RecipeCard from "./RecipeCard";

const RecipeGrid = ({ recipes, category, setCategory, favorites, toggleFavorite }) => {
  const categories = ["All","Breakfast","Lunch","Dinner","Dessert"];
  return (
    <section id="recipes" className="recipes reveal fade-up">
      <h2>Our Recipes</h2>
      <div className="category-buttons">
        {categories.map(cat => (
          <button 
            key={cat} 
            className={cat===category ? "active" : ""} 
            onClick={()=>setCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>
      <div className="recipe-grid">
        {recipes.map(recipe => (
          <RecipeCard 
            key={recipe.id} 
            recipe={recipe} 
            isFavorite={favorites.includes(recipe.id)} 
            toggleFavorite={toggleFavorite} 
          />
        ))}
      </div>
    </section>
  );
};

export default RecipeGrid;
