import { Suspense } from "react";
import { connection } from "next/server";
import { getAllPokemons, getAllFavorites } from "@/lib/queries";
import Pokedex from "@/components/Pokedex";

// Composant serveur : lit la base directement, sans passer par l'API
async function PokedexData() {
    await connection(); // données lues à chaque requête, pas au build
    const [pokemons, favorites] = await Promise.all([getAllPokemons(), getAllFavorites()]);
    return <Pokedex initialPokemons={pokemons} initialFavorites={favorites} />;
}

export default function Page() {
    return (
        <Suspense fallback={<p className="loading">Chargement du Pokédex…</p>}>
            <PokedexData />
        </Suspense>
    );
}
