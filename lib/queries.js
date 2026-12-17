import { pool } from "./db";

export const FAVORITE_SELECT = `
    SELECT f.id, f.pokemon_id, p.pokeapi_id, p.name, p.height,
           p.weight, p.image_url, p.type, f.created_at
    FROM favorite f
    JOIN pokemon p ON p.id = f.pokemon_id`;

// Renvoie un entier positif, ou null si la valeur est invalide
export const toId = (value) => {
    const n = Number(value);
    return Number.isInteger(n) && n > 0 ? n : null;
};

export const serverError = (error) => {
    console.error(error);
    return Response.json({ message: "Erreur serveur" }, { status: 500 });
};

export async function getAllPokemons() {
    const { rows } = await pool.query("SELECT * FROM pokemon ORDER BY pokeapi_id");
    return rows;
}

export async function getAllFavorites() {
    const { rows } = await pool.query(`${FAVORITE_SELECT} ORDER BY f.id`);
    return rows;
}
