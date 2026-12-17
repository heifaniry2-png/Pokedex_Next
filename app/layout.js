import "./globals.css";

export const metadata = {
    title: "Pokédex",
    description: "Liste des Pokémon et gestion des favoris"
};

export default function RootLayout({ children }) {
    return (
        <html lang="fr">
            <body>{children}</body>
        </html>
    );
}
