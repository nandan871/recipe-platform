import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import RecipeGrid from "../components/RecipeGrid";
import Testimonials from "../components/Testimonials";
import FAQ from "../components/FAQ";
import Footer from "../components/Footer";
import recipes from "../data/recipes";
import { db } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { revealOnScroll } from "../utils/scrollReveal";
import { useNavigate } from "react-router-dom";

const Home = ({ user }) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate();

  // Filter recipes
  const filteredRecipes = recipes.filter(
    (recipe) =>
      (category === "All" || recipe.category === category) &&
      recipe.title.toLowerCase().includes(search.toLowerCase())
  );

  // Load favorites if logged in
  useEffect(() => {
    if (user) {
      const fetchFavorites = async () => {
        const docRef = doc(db, "favorites", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) setFavorites(docSnap.data().recipes || []);
      };
      fetchFavorites();
    } else {
      setFavorites([]);
    }
  }, [user]);

  // Toggle favorite (redirect if not logged in)
  const toggleFavorite = async (id) => {
    if (!user) {
      navigate("/login");
      return;
    }
    const updated = favorites.includes(id)
      ? favorites.filter((f) => f !== id)
      : [...favorites, id];
    setFavorites(updated);
    await setDoc(doc(db, "favorites", user.uid), { recipes: updated });
  };

  useEffect(() => {
    window.addEventListener("scroll", revealOnScroll);
    window.addEventListener("load", revealOnScroll);
    return () => {
      window.removeEventListener("scroll", revealOnScroll);
      window.removeEventListener("load", revealOnScroll);
    };
  }, []);

  return (
    <>
      <Navbar search={search} setSearch={setSearch} user={user} />
      <Hero />
      <RecipeGrid
        recipes={filteredRecipes}
        category={category}
        setCategory={setCategory}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
      />
      <Testimonials />
      <FAQ />
      <Footer />
      <button className="sticky-btn">Subscribe</button>
    </>
  );
};

export default Home;
