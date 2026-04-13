import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [pokemon, setPokemon] = useState("");
  const [data, setData] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    if (!search) return;

    fetch(`https://pokeapi.co/api/v2/pokemon/${search.toLowerCase()}`)
      .then((res) => {
        if (!res.ok) throw new Error("Erro");
        return res.json();
      })
      .then((res) => setData(res))
      .catch(() => {
        setData(null);
        alert("Pokémon não encontrado!");
      });
  }, [search]);

  const handleSearch = () => {
    if (pokemon.trim() === "") return;
    setSearch(pokemon);
    setPokemon("");
  };

  return (
    <div className="container">
      <h1>POKEDEX</h1>

      <div className="searchBox">
        <input
          type="text"
          placeholder="Digite o nome do Pokémon"
          value={pokemon}
          onChange={(e) => setPokemon(e.target.value)}
        />
        <button onClick={handleSearch}>Buscar</button>
      </div>

      {data && (
        <div className="card">
          <h2>{data.name.toUpperCase()}</h2>

          <div className="images">
            <img src={data.sprites.front_default} alt="front" />
            <img src={data.sprites.back_default} alt="back" />
          </div>

          <p>
            <strong>Tipo:</strong>{" "}
            {data.types.map((t) => t.type.name).join(", ")}
          </p>

          <p>
            <strong>Habilidades:</strong>{" "}
            {data.abilities.map((a) => a.ability.name).join(", ")}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;