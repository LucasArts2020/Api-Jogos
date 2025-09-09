function GameCard({ game }) {
  return (
    <div className="game-card">
      <img className="game-card-image" src={game.image} alt={game.name} />
      <div className="game-card-content">
        <h3 className="game-card-title">{game.name}</h3>
        <p className="game-card-info">⭐ {game.rating} / 5</p>
      </div>
    </div>
  );
}

export default GameCard;
