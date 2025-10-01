import React from "react";

const RecipeCard = ({ recipe, isFavorite, toggleFavorite }) => {
  return (
    <div className="recipe-card reveal fade-up">
      <img src={recipe.img} alt={recipe.title} />
      <h3>{recipe.title}</h3>
      <p>{recipe.category}</p>
      <button className={`fav-btn ${isFavorite ? "active" : ""}`} onClick={()=>toggleFavorite(recipe.id)}>
        {isFavorite ? "❤️" : "🤍"}
      </button>
    </div>
  );
};

export default RecipeCard;
