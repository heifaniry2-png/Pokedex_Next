"use client";

import { useState } from "react";
import PokemonCard from "./PokemonCard";
import SearchBar from "./SearchBar";

// Même serveur que la page : plus besoin de "http://localhost:3000" ni de CORS
const API_URL = "/api";

export default function Pokedex({ initialPokemons, initialFavorites }) {
    const [pokemons] = useState(initialPokemons);
    const [favorites, setFavorites] = useState(initialFavorites);
    const [search, setSearch] = useState("");
    const [selectedPokemon, setSelectedPokemon] = useState(null);
    const [pendingId, setPendingId] = useState(null);
    const [error, setError] = useState("");

    // pokemonId = pokemon.id interne
    const isFavorite = (pokemonId) =>
        favorites.some((favorite) => favorite.pokemon_id === pokemonId);

    const toggleFavorite = async (pokemonId) => {
        if (pendingId !== null) return; // évite les doubles clics
        setPendingId(pokemonId);
        setError("");

        const favorite = favorites.find((item) => item.pokemon_id === pokemonId);

        try {
            if (favorite) {
                const response = await fetch(`${API_URL}/favorites/${favorite.id}`, { method: "DELETE" });
                if (!response.ok) throw new Error((await response.json()).message);
                setFavorites((prev) => prev.filter((item) => item.id !== favorite.id));
            } else {
                const response = await fetch(`${API_URL}/favorites`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ pokemon_id: pokemonId })
                });
                const data = await response.json();
                if (!response.ok) throw new Error(data.message);
                setFavorites((prev) => [...prev, data]);
            }
        } catch (err) {
            setError(err.message || "Impossible de modifier le favori");
        } finally {
            setPendingId(null);
        }
    };

    const getPokemonDetails = async (pokeapiId) => {
        setError("");
        try {
            const response = await fetch(`${API_URL}/pokemons/${pokeapiId}`);
            const data = await response.json();
            if (!response.ok) throw new Error(data.message);
            setSelectedPokemon(data);
            window.scrollTo({ top: 0, behavior: "smooth" });
        } catch (err) {
            setError(err.message || "Pokémon introuvable");
        }
    };

    const query = search.trim().toLowerCase();
    const filteredPokemons = pokemons.filter((pokemon) => pokemon.name.toLowerCase().includes(query));

    return (
        <div className="app">
            <header>
                <h1>Pokédex</h1>
                <SearchBar search={search} setSearch={setSearch} />
            </header>

            {error && <p className="error" role="alert">{error}</p>}

            {selectedPokemon && (
                <section className="pokemon-details">
                    <button onClick={() => setSelectedPokemon(null)}>← Retour</button>
                    <h2>{selectedPokemon.name}</h2>
                    <img src={selectedPokemon.image_url} alt={selectedPokemon.name} width="200" />
                    <p>Numéro : #{selectedPokemon.pokeapi_id}</p>
                    <p>Type : {selectedPokemon.type}</p>
                    <p>Taille : {selectedPokemon.height} m</p>
                    <p>Poids : {selectedPokemon.weight} kg</p>
                    <button onClick={() => toggleFavorite(selectedPokemon.id)}>
                        {isFavorite(selectedPokemon.id) ? "★ Favori" : "+ Ajouter aux favoris"}
                    </button>
                </section>
            )}

            <section className="pokemon-section">
                <h2>Pokémon</h2>
                <p>{filteredPokemons.length} Pokémon trouvé(s)</p>
                <div className="pokemon-list">
                    {filteredPokemons.map((pokemon) => (
                        <PokemonCard
                            key={pokemon.id}
                            pokemon={pokemon}
                            isFavorite={isFavorite(pokemon.id)}
                            onToggleFavorite={toggleFavorite}
                            onShowDetails={getPokemonDetails}
                        />
                    ))}
                </div>
            </section>

            <section className="favorites-section">
                <h2>Mes favoris</h2>
                {favorites.length === 0 ? (
                    <p>Aucun Pokémon dans vos favoris.</p>
                ) : (
                    <div className="favorites-list">
                        {favorites.map((favorite) => (
                            <div className="favorite-card" key={favorite.id}>
                                <img src={favorite.image_url} alt={favorite.name} width="120" />
                                <h3>{favorite.name}</h3>
                                <p>#{favorite.pokeapi_id}</p>
                                <p>Type : {favorite.type}</p>
                                <button onClick={() => getPokemonDetails(favorite.pokeapi_id)}>Détails</button>
                                <button onClick={() => toggleFavorite(favorite.pokemon_id)}>✕ Retirer</button>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
