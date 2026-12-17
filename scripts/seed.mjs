// Lancement : npm run seed  (les variables viennent de .env.local)
import pg from "pg";

const pool = new pg.Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD
});

const API_URL = "https://pokeapi.co/api/v2/pokemon?limit=100";

async function seedPokemon() {
    try {
        console.log("Récupération des Pokémon depuis PokeAPI...");

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Erreur lors de la récupération de PokeAPI");
        }

        const data = await response.json();

        console.log(`${data.results.length} Pokémon trouvés.`);

        let saved = 0;

        for (const pokemon of data.results) {

            const pokemonResponse = await fetch(pokemon.url);

            if (!pokemonResponse.ok) {
                console.log(`Erreur pour ${pokemon.name}`);
                continue;
            }

            const details = await pokemonResponse.json();

            const pokeapiId = details.id;
            const name = details.name;
            const height = details.height / 10;
            const weight = details.weight / 10;

            const imageUrl =
                details.sprites.front_default;

            const type = details.types
                .map((item) => item.type.name)
                .join(" / ");

            await pool.query(
                `
                INSERT INTO pokemon
                (pokeapi_id, name, height, weight, image_url, type)
                VALUES ($1, $2, $3, $4, $5, $6)
                ON CONFLICT (pokeapi_id)
                DO UPDATE SET
                    name = EXCLUDED.name,
                    height = EXCLUDED.height,
                    weight = EXCLUDED.weight,
                    image_url = EXCLUDED.image_url,
                    type = EXCLUDED.type
                `,
                [
                    pokeapiId,
                    name,
                    height,
                    weight,
                    imageUrl,
                    type
                ]
            );

            saved++;
            console.log(`✓ ${name}`);
        }

        console.log(`${saved} Pokémon enregistrés sur ${data.results.length}`);

    } catch (error) {

        console.error("Erreur :", error);

    } finally {

        await pool.end();

    }
}

seedPokemon();