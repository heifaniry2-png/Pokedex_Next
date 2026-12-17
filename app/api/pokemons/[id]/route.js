import { pool } from "@/lib/db";
import { toId, serverError } from "@/lib/queries";

// GET /api/pokemons/:id  (id = numéro Pokédex)
export async function GET(request, { params }) {
    const pokeapiId = toId((await params).id);
    if (!pokeapiId) return Response.json({ message: "Identifiant invalide" }, { status: 400 });

    try {
        const { rows } = await pool.query("SELECT * FROM pokemon WHERE pokeapi_id = $1", [pokeapiId]);
        if (rows.length === 0) return Response.json({ message: "Pokemon introuvable" }, { status: 404 });
        return Response.json(rows[0]);
    } catch (error) {
        return serverError(error);
    }
}
