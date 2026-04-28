import { useEffect, useState } from "react"
import "./index.css"
import { PokemonCards } from "./PokemonCards";

export const Pokemon = () => {
    const [pokemon, setPokemon] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [search, setSearch] = useState("");
    const [typeFilter, setTypeFilter] = useState("");
    const [page, setPage] = useState(0);
    const limit = 8;
    const [favorites, setFavorites] = useState(
        JSON.parse(localStorage.getItem("fav")) || []
    );
    const [selectedPokemon, setSelectedPokemon] = useState(null);


    const toggleFavorite = (id) => {
        let updated;

        if (favorites.includes(id)) {
            updated = favorites.filter((f) => f !== id);
        } else {
            updated = [...favorites, id];
        }

        setFavorites(updated);
        localStorage.setItem("fav", JSON.stringify(updated));
    };


    const formatName = (name) => {
        return name
            .split("-")
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ");
    };






    const Api = "https://pokeapi.co/api/v2/pokemon?limit=120";
    const fetchPokemon = async () => {
        try {
            const res = await fetch(Api);
            const data = await res.json();
            // console.log(data);

            const PokemonData = data.results.map(async (curPokemon) => {
                // console.log(curPokemon.url);
                const res = await fetch(curPokemon.url);
                const data = await res.json();

                return data;
            });

            // console.log(PokemonData);
            const detailedResponse = await Promise.all(PokemonData);
            console.log(detailedResponse);
            setPokemon(detailedResponse);
            setLoading(false);


        } catch (error) {
            console.log(error);
            setLoading(false);
            setError(error);
        }
    }
    useEffect(() => {
        fetchPokemon();
    }, []);



    const searchData = pokemon.filter((curPokemon) => {
        const matchesSearch = curPokemon.name.toLowerCase().includes(search.toLowerCase());
        const matchesType =
            typeFilter === "" ||
            curPokemon.types.some((type) => type.type.name === typeFilter);

        return matchesSearch && matchesType;
    });


    const favoritePokemons = pokemon.filter((p) =>
        favorites.includes(p.id)
    );
    const paginatedData = searchData.slice(page, page + limit);

    if (loading) {
        return (
            <div>
                <h1>Loading....</h1>
            </div>

        );
    }

    if (error) {
        return (
            <div>
                <h1>Error: {error.message}</h1>
            </div>
        );
    }



    return (
        <>
            <section className="container">
                <header>
                    <h1>
                        Pokemon List
                    </h1>
                </header>
                <div className="pokemon-search">
                    <div className="search-box">
                        <span className="search-icon">🔍</span>
                        <input
                            type="text"
                            placeholder="Search Pokemon"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>


                    <select onChange={(e) => setTypeFilter(e.target.value)}>
                        <option value="">All Types</option>
                        <option value="grass">Grass</option>
                        <option value="fire">Fire</option>
                        <option value="water">Water</option>
                        <option value="poison">Poison</option>
                    </select>
                </div>
                {favoritePokemons.length > 0 && (
                    <>
                        <h2>❤️ Favorites</h2>

                        <ul className="cards">
                            {favoritePokemons.map((curPokemon) => (
                                <PokemonCards
                                    key={curPokemon.id}
                                    pokemon={curPokemon}
                                    formatName={formatName}
                                    favorites={favorites}
                                    toggleFavorite={toggleFavorite}
                                    onSelect={setSelectedPokemon}
                                />
                            ))}
                        </ul>
                    </>
                )}


                <div>
                    <ul className="cards">
                        {paginatedData.map((curPokemon) => {
                            return (
                                <PokemonCards key={curPokemon.id} pokemon={curPokemon} formatName={formatName} favorites={favorites}
                                    toggleFavorite={toggleFavorite} />
                            )
                        })}

                    </ul>
                    <div className="pagination">
                        <button onClick={() => setPage(page - limit)} disabled={page === 0}>
                            Prev
                        </button>

                        <button
                            onClick={() => setPage(page + limit)}
                            disabled={page + limit >= searchData.length}
                        >
                            Next
                        </button>
                    </div>

                </div>
                {selectedPokemon && (
                    <div className="modal">
                        <div className="modal-content">
                            <h2>{formatName(selectedPokemon.name)}</h2>

                            <img
                                src={selectedPokemon.sprites.other.dream_world.front_default}
                                alt={selectedPokemon.name}
                                className="pokemon-image"
                            />

                            <p>HP: {selectedPokemon.stats[0].base_stat}</p>
                            <p>Attack: {selectedPokemon.stats[1].base_stat}</p>
                            <p>Speed: {selectedPokemon.stats[5].base_stat}</p>

                            <button onClick={() => setSelectedPokemon(null)}>
                                Close
                            </button>
                        </div>
                    </div>
                )}
            </section>
        </>

    )
}