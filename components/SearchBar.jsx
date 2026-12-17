function SearchBar({ search, setSearch }) {
    return (
        <div className="search-container">

            <input
                type="text"
                placeholder="Rechercher un Pokémon"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

        </div>
    );
}

export default SearchBar;