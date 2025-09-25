import { useCallback, useEffect, useState } from 'react';
import './App.css';

import Caracteristicas from './componentes/Caracteristicas.jsx';

export default function App() {
  const [count, setCount] = useState(1); // Iniciando contador em 1
  const [characters, setCharacters] = useState([]) // Criando Array de personagem
  const maxNumberOfCharacters = 826 // número máximo de personagens

  // Definindo função que vai buscar os dados do personagem e salvar em um estado
  const getCharacterWithLastEpisode = useCallback(async () => {
    // buscando os dados do personagem pelo id

    if (count > maxNumberOfCharacters) {
      setCount(1) // volta o count pra buscar o primeiro personagem
      return // sai da função para evitar que chame um personagem que não existe
    }

    const response = await fetch(`https://rickandmortyapi.com/api/character/${count}`).then(res => res.json());
  
    const {
      name,
      status,
      species,
      gender,
      image,
      episode: episodes
    } = response // extraindo os dados da resposta da API
  
    const lastEpisodeUrl = episodes[episodes.length - 1] // pegando último episódio, pelo último item do Array
    const lastEpisode = await fetch(lastEpisodeUrl).then(res => res.json()) // buscando pelo último episódio através do URL da API

    const character = [
      {
        name,
        status,
        species,
        gender,
        image,
        lastEpisode: lastEpisode.name
      }
  ] // criando objeto final com o nome do último episódio incluso

    setCharacters(character)
  }, [count])

  const getNextCharacter = () => {
    setCount((count) => count + 1)
    getCharacterWithLastEpisode()
  }

  useEffect(() => {
    getCharacterWithLastEpisode()
  }, [count, getCharacterWithLastEpisode])

  // Requisito: Depois de que terminar todos os personagens ele deve voltar pro primeiro
  
  return (
    <>
      <div className="container">
        <h1 className="title">Rick and Morty</h1>
        {characters.map((char, index) => (
          <Caracteristicas key={index} character={char} />
        ))}
      </div>

      <div className="App">
        <button onClick={() => getNextCharacter()}><p> PROXIMO</p></button>
      </div>
    </>
  );
}

// const characters = [
//   {
//     name: "Fido",
//     status: "Vivo",
//     species: "Animal-Cachorro",
//     gender: "Macho",
//     image: "https://rickandmortyapi.com/api/character/avatar/397.jpeg",
//     lastEpisode: "S01E02"
//   }
// ];