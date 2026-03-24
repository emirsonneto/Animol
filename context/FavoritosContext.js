import React, { createContext, useContext, useState } from "react";

export const FavoritosContext = createContext();

export const FavoritosProvider = ({ children }) => {
  const [favoritos, setFavoritos] = useState([]);

  const toggleFavoritos = (anime) => {
    setFavoritos((prev) => {
      const existe = prev.some((f) => f.mal_id === anime.mal_id);

      if (existe) {
        return prev.filter((f) => f.mal_id !== anime.mal_id);
      } else {
        return [...prev, anime];
      }
    });
  };

  return (
    <FavoritosContext.Provider value={{ favoritos, toggleFavoritos }}>
      {children}
    </FavoritosContext.Provider>
  );
};

export const useFavoritos = () => useContext(FavoritosContext);