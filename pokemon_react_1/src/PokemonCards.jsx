export const PokemonCards = ({ pokemon, favorites, toggleFavorite, onSelect }) => {
    return (
        <li className="pokemon-card" onClick={() => onSelect(pokemon)}>


            <button
                className="fav-btn"
                onClick={(e) => {
                    e.stopPropagation();   // ✅ THIS FIXES IT
                    toggleFavorite(pokemon.id);
                }}
            >
                {favorites.includes(pokemon.id) ? "❤️" : "🤍"}
            </button>
            <figure>
                <img src={pokemon.sprites.other.dream_world.front_default}
                    alt={pokemon.name}
                    className="pokemon-image" />

            </figure>

            <h1 className="pokemon-name">{pokemon.name}</h1>
            <div className="pokemon-info and highlight">
                <div className="types">
                    {pokemon.types.map((curType) => (
                        <span key={curType.type.name} className="type">
                            {curType.type.name}
                        </span>
                    ))}
                </div>
            </div>
            <div className="grid-three-cols">
                <p className="pokemon-info">
                    <span>
                        Height:{pokemon.height}
                    </span>
                </p>

                <p className="pokemon-info">
                    <span>
                        Weight:{pokemon.weight}
                    </span>
                </p>

                <p className="pokemon-info">
                    <span>
                        Speed:{pokemon.stats[5].base_stat}
                    </span>
                </p>
            </div>



            <div className="grid-three-cols">

                <div className="pokemon-info">
                    <p>{pokemon.base_experience}</p>
                    <span>
                        Experience:
                    </span>
                </div>

                <div className="pokemon-info">
                    <p>{pokemon.stats[1].base_stat}</p>
                    <span>
                        Attack:
                    </span>
                </div>

                <div className="pokemon-info">
                    <p>
                        {pokemon.abilities
                            .map((abilityInfo) => abilityInfo.ability.name)
                            .slice(0, 1)
                            .join(", ")}</p>
                    <span>
                        Abilities:
                    </span>
                </div>
            </div>
        </li >

    )
}