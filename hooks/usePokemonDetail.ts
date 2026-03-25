import { PokemonDetail, RawPokemonResponse } from "@/types/pokemon";
import { useQuery } from "@tanstack/react-query";

const getImageUrl = (id: number) =>
  `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

async function fetchPokemonDetail(id: number): Promise<PokemonDetail> {
  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}/`);
  const data: RawPokemonResponse = await res.json();

  return {
    id: data.id,
    name: data.name,
    imageUrl: getImageUrl(data.id),
    types: data.types.map((t) => t.type.name),
    stats: data.stats.map((s) => ({
      name: s.stat.name,
      value: s.base_stat,
    })),
    abilities: data.abilities
      .filter((a) => !a.is_hidden)
      .map((a) => a.ability.name),
    height: data.height,
    weight: data.weight,
    baseExperience: data.base_experience,
  };
}

export const usePokemonDetail = (id: number) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["pokemon", id],
    queryFn: () => fetchPokemonDetail(id),
  });

  return {
    pokemon: data ?? null,
    loading: isLoading,
    error: error ? "Failed to load Pokemon" : null,
  };
};
