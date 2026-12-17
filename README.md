# Pokédex (Next.js)

Version Next.js (App Router) du projet PokeAPI : une seule application remplace le
frontend React/Vite et le backend Express.

## Installation

1. Installer les dépendances :

   ```bash
   npm install
   ```

2. Créer la base et les tables (PostgreSQL) :

   ```bash
   createdb pokedex
   psql -d pokedex -f db-schema.sql
   ```

3. Copier `.env.example` en `.env.local` et y mettre tes identifiants PostgreSQL.

4. Remplir la base avec 100 Pokémon depuis pokeapi.co :

   ```bash
   npm run seed
   ```

5. Lancer l'application sur http://localhost:3000 :

   ```bash
   npm run dev
   ```

## Structure

| Fichier | Rôle | Ancien équivalent |
|---|---|---|
| `app/page.js` | Page d'accueil, lit la base côté serveur | `App.jsx` (useEffect + fetch) |
| `components/Pokedex.jsx` | Interface interactive (`"use client"`) | `App.jsx` |
| `components/PokemonCard.jsx`, `SearchBar.jsx` | Composants d'affichage | identiques |
| `app/api/pokemons/route.js` | `GET /api/pokemons` | `getPokemons` |
| `app/api/pokemons/[id]/route.js` | `GET /api/pokemons/:id` (numéro Pokédex) | `getPokemonById` |
| `app/api/favorites/route.js` | `GET` et `POST /api/favorites` | `getFavorites`, `addFavorite` |
| `app/api/favorites/[id]/route.js` | `DELETE /api/favorites/:id` | `deleteFavorite` |
| `lib/db.js` | Pool PostgreSQL | `config/database.js` |
| `lib/queries.js` | Requêtes et validation partagées | `pokemonController.js` |
| `scripts/seed.mjs` | Remplissage de la base | `seedPokemon.js` |
| `db-schema.sql` | Schéma des tables | absent auparavant |
