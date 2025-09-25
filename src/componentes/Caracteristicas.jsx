import "./Caracteristicas.css";

export default function Caracteristicas({ character }) {
  return (
    <div className="card">
      <img src={character.image} alt={character.name} />

      <div>
        <h2>{character.name}</h2>
        <p><strong>Status:</strong> {character.status}</p>
        <p><strong>Espécie:</strong> {character.species}</p>
        <p><strong>Gênero:</strong> {character.gender}</p>
        <p><strong>Último episódio:</strong> {character.lastEpisode}</p>
      </div>
    </div>
  );
}
