import { connection } from "next/server";
import { pool } from "@/lib/db";
import { FAVORITE_SELECT, toId, serverError, getAllFavorites } from "@/lib/queries";

// GET /api/favorites
export async function GET() {
    await connection(); // lire la base à chaque requête, jamais pendant le build
    try {
        return Response.json(await getAllFavorites());
    } catch (error) {
        return serverError(error);
    }
}

// POST /api/favorites  { pokemon_id }
export async function POST(request) {
    const body = await request.json().catch(() => null);
    const pokemonId = toId(body?.pokemon_id);
    if (!pokemonId) {
        return Response.json({ message: "pokemon_id doit être un entier positif" }, { status: 400 });
    }

    try {
        const exists = await pool.query("SELECT 1 FROM pokemon WHERE id = $1", [pokemonId]);
        if (exists.rowCount === 0) return Response.json({ message: "Pokemon introuvable" }, { status: 404 });

        const inserted = await pool.query(
            `INSERT INTO favorite (pokemon_id) VALUES ($1)
             ON CONFLICT (pokemon_id) DO NOTHING
             RETURNING id`,
            [pokemonId]
        );
        if (inserted.rowCount === 0) return Response.json({ message: "Déjà dans les favoris" }, { status: 409 });

        const { rows } = await pool.query(`${FAVORITE_SELECT} WHERE f.id = $1`, [inserted.rows[0].id]);
        return Response.json(rows[0], { status: 201 });
    } catch (error) {
        return serverError(error);
    }
}
