// src/App.js

import { useEffect, useState } from "react";
import GameCard from "./components/GameCard";
import SearchBar from "./components/SearchBar";
import api from "./services/api";

function App() {
  const [games, setGames] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const executeSearch = async () => {
      if (!searchTerm) return;

      setGames([]);

      try {
        const response = await api.get(
          `/api/games?title=${encodeURIComponent(searchTerm)}`
        );
        if (response.data.results) {
          setGames(response.data.results);
        }
      } catch (error) {
        console.error("Erro ao buscar jogos:", error);
      }
    };

    executeSearch();
  }, [searchTerm]);
  return (
    <div>
      <h1>🎮 Catálogo de Jogos</h1>

      <SearchBar onSearch={setSearchTerm} />

      <div className="game-list">
        {games.map((game) => (
          <GameCard
            key={game.id}
            game={{
              name: game.name,
              rating: game.rating,
              image: game.background_image,
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
