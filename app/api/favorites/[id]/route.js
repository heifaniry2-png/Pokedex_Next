import { pool } from "@/lib/db";
import { toId, serverError } from "@/lib/queries";

// DELETE /api/favorites/:id
export async function DELETE(request, { params }) {
    const id = toId((await params).id);
    if (!id) return Response.json({ message: "Identifiant invalide" }, { status: 400 });

    try {
        const { rowCount } = await pool.query("DELETE FROM favorite WHERE id = $1", [id]);
        if (rowCount === 0) return Response.json({ message: "Favori introuvable" }, { status: 404 });
        return Response.json({ message: "Favori supprimé" });
    } catch (error) {
        return serverError(error);
    }
}
