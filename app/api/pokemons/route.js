import { connection } from "next/server";
import { getAllPokemons, serverError } from "@/lib/queries";

// GET /api/pokemons
export async function GET() {
    await connection(); // lire la base à chaque requête, jamais pendant le build
    try {
        return Response.json(await getAllPokemons());
    } catch (error) {
        return serverError(error);
    }
}
