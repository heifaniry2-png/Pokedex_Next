function PokemonCard({
    pokemon,
    isFavorite,
    onToggleFavorite,
    onShowDetails
}) {
    return (
        <div className="pokemon-card">

            {/* Image */}
            <img
                src={pokemon.image_url}
                alt={pokemon.name}
            />

            {/* Nom */}
            <h2>
                {pokemon.name}
            </h2>

            {/* Numéro */}
            <p>
                #{pokemon.pokeapi_id}
            </p>

            {/* Type */}
            <p>
                Type : {pokemon.type}
            </p>

            {/* Taille */}
            <p>
                Taille : {pokemon.height} m
            </p>

            {/* Poids */}
            <p>
                Poids : {pokemon.weight} kg
            </p>

            {/* Voir les détails */}
            <button
                onClick={() => onShowDetails(pokemon.pokeapi_id)}
            >
                Voir détails
            </button>

            {/* Favoris */}
            <button
                onClick={() => onToggleFavorite(pokemon.id)}
            >
                {isFavorite
                    ? "★ Favori"
                    : "+ Ajouter aux favoris"}
            </button>

        </div>
    );
}

export default PokemonCard;